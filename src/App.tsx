import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './views/HomeView';
import ProductListView from './views/ProductListView';
import ProductDetail from './components/ProductDetail';
import CssGuide from './components/CssGuide';
import PublishModal from './components/PublishModal';
import LoginModal from './components/LoginModal';
import { mockProducts } from './mockData';
import { Product, User } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'products' | 'docs'>('home');
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
  
  // Real-time sharing of search parameters from Header to Product List
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);

  // Simulated login user
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [currentUser, setCurrentUser] = useState<User | null>({
    name: '林学长',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150',
    college: '信息工程学院 研一',
    studentIdVerified: true
  });

  // Modal open status
  const [publishModalOpen, setPublishModalOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  // Dynamically track detailed product page
  const activeProduct = mockProducts.find(p => p.id === selectedProductId);

  const handleNavigate = (view: 'home' | 'products' | 'docs') => {
    setCurrentView(view);
    setSelectedProductId(null); // Clear detailed page selection when moving tabs
  };

  const handleCategoryClick = (catId: number) => {
    setSelectedCategoryId(catId === 0 ? null : catId);
    setSearchKeyword('');
    setCurrentView('products');
    setSelectedProductId(null);
  };

  const handleProductClick = (prodId: number) => {
    setSelectedProductId(prodId);
  };

  const handleSearch = (keyword: string) => {
    setSearchKeyword(keyword);
    setSelectedCategoryId(null); // clear category during full search
  };

  const handleLoginToggle = () => {
    if (isLoggedIn) {
      setIsLoggedIn(false);
      setCurrentUser(null);
    } else {
      setLoginModalOpen(true);
    }
  };

  const handlePublishSuccess = (newProduct: Product) => {
    // Append the newly published product metadata into mock products list (in real life API, but we prepend or insert it to show feedback)
    mockProducts.unshift(newProduct);
    // Directly guide to listing page so they instantly spot their goods!
    setCurrentView('products');
    setSelectedProductId(null);
  };

  return (
    <div className="min-h-screen bg-gray-50/60 font-sans flex flex-col justify-between selection:bg-amber-400 selection:text-black">
      
      {/* Dynamic Modern Sticky Header */}
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        searchKeyword={searchKeyword}
        onSearch={handleSearch}
        isLoggedIn={isLoggedIn}
        onLoginToggle={handleLoginToggle}
        currentUser={currentUser}
        onPublishClick={() => setPublishModalOpen(true)}
      />

      {/* Main Body with Smooth Page Transitions */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        <AnimatePresence mode="wait">
          {activeProduct ? (
            <motion.div
              key="detail"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <ProductDetail 
                product={activeProduct} 
                onBack={() => setSelectedProductId(null)} 
              />
            </motion.div>
          ) : (
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              {currentView === 'home' && (
                <HomeView
                  onCategoryClick={handleCategoryClick}
                  onProductClick={handleProductClick}
                />
              )}
              {currentView === 'products' && (
                <ProductListView
                  initialCategoryId={selectedCategoryId}
                  searchKeyword={searchKeyword}
                  onProductClick={handleProductClick}
                />
              )}
              {currentView === 'docs' && <CssGuide />}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Modern footer with pledges & school indicators */}
      <Footer />

      {/* Fully interactive publish mock modal */}
      <AnimatePresence>
        {publishModalOpen && (
          <PublishModal
            isOpen={publishModalOpen}
            onClose={() => setPublishModalOpen(false)}
            onPublishSuccess={handlePublishSuccess}
          />
        )}
      </AnimatePresence>

      {/* Fully interactive campus login / signup modal */}
      <AnimatePresence>
        {loginModalOpen && (
          <LoginModal
            isOpen={loginModalOpen}
            onClose={() => setLoginModalOpen(false)}
            onLoginSuccess={(user) => {
              setIsLoggedIn(true);
              setCurrentUser(user);
            }}
          />
        )}
      </AnimatePresence>

    </div>
  );
}

