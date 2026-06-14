import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Eye, 
  Flame, 
  MapPin, 
  Heart, 
  Sparkles, 
  MessageSquare,
  Smartphone,
  Laptop,
  BookOpen,
  Trophy,
  Gamepad,
  Bike,
  Home as HomeIcon
} from 'lucide-react';
import { mockBanners, mockCategories, mockProducts } from '../mockData';
import { Category, Product } from '../types';

interface HomeViewProps {
  onCategoryClick: (catId: number) => void;
  onProductClick: (prodId: number) => void;
}

export default function HomeView({ onCategoryClick, onProductClick }: HomeViewProps) {
  const [currentBanner, setCurrentBanner] = useState(0);

  const getCategoryIcon = (id: number) => {
    const size = "w-6 h-6 stroke-[2]";
    switch (id) {
      case 1: return <Smartphone className={size} />;
      case 2: return <Laptop className={size} />;
      case 3: return <BookOpen className={size} />;
      case 4: return <Trophy className={size} />;
      case 5: return <Sparkles className={size} />;
      case 6: return <Gamepad className={size} />;
      case 7: return <Bike className={size} />;
      case 8: return <HomeIcon className={size} />;
      default: return null;
    }
  };

  // Auto scroll banners
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % mockBanners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handlePrevBanner = () => {
    setCurrentBanner((prev) => (prev - 1 + mockBanners.length) % mockBanners.length);
  };

  const handleNextBanner = () => {
    setCurrentBanner((prev) => (prev + 1) % mockBanners.length);
  };

  const getFirstImage = (imagesStr: string) => {
    try {
      const parsed = JSON.parse(imagesStr);
      return parsed[0] || 'https://picsum.photos/300/300?random=default';
    } catch {
      return 'https://picsum.photos/300/300?random=default';
    }
  };

  return (
    <div className="space-y-12">
      
      {/* 🚀 BANNER CAROUSEL - Redesigned with Rounded Glass & Dynamic Gradient Backgrounds */}
      <section className="relative rounded-3xl overflow-hidden shadow-2xl group">
        <div className="relative h-[250px] sm:h-[380px] w-full overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentBanner}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="absolute inset-0 w-full h-full"
            >
              {/* Gradient overlay overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10 z-10" />
              <img
                src={mockBanners[currentBanner].image}
                alt={mockBanners[currentBanner].title}
                className="w-full h-full object-cover select-none"
              />
              
              {/* Rich young-styled floating content */}
              <div className="absolute inset-x-0 bottom-0 z-20 p-6 sm:p-12 text-left flex flex-col items-start gap-2.5 sm:gap-4">
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 bg-gradient-to-tr ${mockBanners[currentBanner].gradient ? mockBanners[currentBanner].gradient.replace('indigo-600 to-violet-500', 'amber-400 to-emerald-500') : "from-amber-400 to-emerald-500"} text-slate-900 text-xs font-black rounded-full shadow-lg tracking-widest uppercase`}>
                    Campus Campaign
                  </span>
                  <span className="flex items-center gap-1 text-[10px] sm:text-xs text-emerald-300 font-bold bg-white/10 backdrop-blur-md px-2.5 py-0.5 rounded-full">
                    <Sparkles className="w-3 h-3 text-emerald-450 animate-spin" /> Live Updates
                  </span>
                </div>
                <div>
                  <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white leading-tight filter drop-shadow-md">
                    {mockBanners[currentBanner].title}
                  </h2>
                  <p className="text-xs sm:text-base text-slate-200 mt-2 font-medium max-w-xl line-clamp-2">
                    {mockBanners[currentBanner].subTitle}
                  </p>
                </div>

                <button 
                  onClick={() => onCategoryClick(1)} // Redirects or triggers exploration
                  className="mt-2 text-xs sm:text-sm font-black px-6 py-2.5 bg-gradient-to-tr from-amber-400 to-emerald-500 text-slate-900 rounded-full hover:brightness-105 transition-all duration-300 shadow-md flex items-center gap-2 cursor-pointer"
                >
                  立即抢宝 🏫
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Left / Right Navigations */}
          <button
            onClick={handlePrevBanner}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white hover:text-black hover:scale-115 opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNextBanner}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white hover:text-black hover:scale-115 opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Indicators */}
          <div className="absolute bottom-5 right-6 sm:right-12 z-30 flex gap-2">
            {mockBanners.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentBanner(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === currentBanner ? 'w-6 bg-emerald-500' : 'w-2 bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 📱商品分类 - Redesigned like Xiaohongshu/Xianyu Circle Buttons */}
      <section className="bg-white/50 backdrop-blur-sm p-6 sm:p-8 rounded-3xl shadow-sm border border-white/60">
        <div className="flex items-center justify-between mb-6">
          <div className="text-left">
            <h3 className="text-lg font-black text-slate-800 tracking-tight flex items-center gap-2">
              <span className="text-xl">🎪</span> 校园好物市集分类
            </h3>
            <p className="text-xs text-slate-400">一键筛选低碳生活好物，快速探索师兄师姐的精选推荐</p>
          </div>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-4 lg:grid-cols-8 gap-4 sm:gap-6">
          {mockCategories.map((category) => (
            <motion.div
              whileHover={{ 
                y: -10, 
                scale: 1.08,
                transition: { type: 'spring', stiffness: 450, damping: 11 } 
              }}
              whileTap={{ scale: 0.92 }}
              onClick={() => onCategoryClick(category.id)}
              key={category.id}
              className="flex flex-col items-center cursor-pointer group"
            >
              <div className={`w-14 h-14 sm:w-16 sm:h-16 ${category.color ? category.color.replace('indigo', 'emerald') : 'bg-white text-emerald-600 border-slate-100'} border rounded-2xl flex items-center justify-center shadow-xs transition-all duration-300 group-hover:shadow-md group-hover:scale-110`}>
                {getCategoryIcon(category.id) || <span className="text-2xl">{category.icon}</span>}
              </div>
              <span className="text-xs font-bold text-slate-500 group-hover:text-emerald-600 mt-2.5 transition-colors">
                {category.name}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 🔥热门商品 - Dynamic Bento/Tinder Inspired Grid */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="text-left">
            <h3 className="text-lg font-black text-slate-800 tracking-tight flex items-center gap-2">
              <Flame className="w-5 h-5 text-indigo-600 animate-pulse fill-indigo-100" />
              <span>新鲜好物 🔥</span>
              <span className="text-[10px] leading-tight px-2 py-0.5 bg-gradient-to-tr from-indigo-600 to-violet-500 text-white font-extrabold rounded-md uppercase tracking-wider animate-bounce">New</span>
            </h3>
            <p className="text-xs text-slate-400">目前校内浏览度爆表、最多人想咬定的好物</p>
          </div>
          <button 
            onClick={() => onCategoryClick(0)} // Toggle to show all products
            className="text-xs font-bold px-4 py-2 bg-white/60 hover:bg-gradient-to-tr hover:from-indigo-600 hover:to-violet-505 hover:bg-indigo-600 hover:text-white rounded-full text-slate-600 transition-all duration-300 border border-slate-200"
          >
            查看更多宝贝 →
          </button>
        </div>

        {/* The Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockProducts.slice(0, 6).map((product) => (
            <motion.div
              layoutId={`product-card-${product.id}`}
              onClick={() => onProductClick(product.id)}
              key={product.id}
              whileHover={{ 
                y: -12, 
                scale: 1.025,
                boxShadow: "0 25px 50px -12px rgba(16, 185, 129, 0.08)",
                transition: { type: "spring", stiffness: 350, damping: 13 }
              }}
              whileTap={{ scale: 0.98 }}
              className="bg-white rounded-[24px] overflow-hidden border border-slate-150/80 shadow-sm cursor-pointer group flex flex-col justify-between transition-all duration-500 relative"
            >
              {/* Floating Conditions Badges */}
              <div className="absolute top-3 left-3 z-20 flex flex-wrap gap-1.5 pointer-events-none">
                <span className="px-2.5 py-1 bg-white/90 backdrop-blur text-amber-600 text-[10px] font-bold rounded-lg shadow-sm border border-amber-100">
                  {product.condition}
                </span>
                {product.isUrgent && (
                  <span className="px-2.5 py-1 bg-rose-500 text-white text-[10px] font-bold rounded-lg shadow-sm">
                    ⚡ 急售
                  </span>
                )}
                {product.freeShipping && (
                  <span className="px-2.5 py-1 bg-emerald-500 text-white text-[10px] font-bold rounded-lg shadow-sm">
                    📦 包邮
                  </span>
                )}
              </div>

              {/* Heart Badge */}
              <button 
                onClick={(e) => { e.stopPropagation(); }}
                className="absolute top-3 right-3 z-20 p-2 bg-white/80 hover:bg-white backdrop-blur-md rounded-full shadow-md text-slate-400 hover:text-rose-500 hover:scale-110 active:scale-95 transition-all"
              >
                <Heart className="w-3.5 h-3.5" />
              </button>

              {/* Card Image */}
              <div className="w-full h-[220px] overflow-hidden relative bg-slate-100">
                <img
                  src={getFirstImage(product.images)}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  onError={(e) => {
                    const img = e.target as HTMLImageElement;
                    img.src = 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=300';
                  }}
                />
                <div className="absolute bottom-0 inset-x-0 h-1/4 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              {/* Card Content info */}
              <div className="p-5 flex-1 flex flex-col justify-between text-left">
                {/* Product title & brief des */}
                <div>
                  <h4 className="text-[14px] sm:text-base font-black text-slate-800 group-hover:text-emerald-600 transition-colors line-clamp-2 leading-snug">
                    {product.title}
                  </h4>
                  <p className="text-xs text-slate-400 line-clamp-1 mt-1 font-bold select-none">
                    {product.description}
                  </p>
                </div>

                {/* Seller Detail Row (Very Xianyu/Redbook Vibe) */}
                <div className="flex items-center justify-between border-t border-b border-slate-50 py-3.5 my-3.5">
                  <div className="flex items-center gap-2">
                    <img
                      src={product.seller.avatar}
                      alt={product.seller.name}
                      className="w-7 h-7 rounded-full object-cover ring-2 ring-slate-100"
                    />
                    <div className="flex flex-col text-[10px] leading-3 text-left">
                      <span className="font-extrabold text-slate-700 flex items-center gap-1">
                        {product.seller.name}
                        {product.seller.verified && (
                          <span className="text-[9px] text-emerald-600 font-extrabold bg-emerald-50 px-1 rounded-sm border border-emerald-100 scale-90">已证</span>
                        )}
                      </span>
                      <span className="text-slate-400 mt-0.5 font-bold">{product.seller.college}</span>
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-100 font-extrabold px-2 py-0.5 rounded-full scale-90 inline-block animate-pulse">
                      {product.seller.tag || '在校认证'}
                    </span>
                  </div>
                </div>

                {/* Pricing & Footer Location Row */}
                <div className="flex items-stretch justify-between">
                  <div className="flex items-baseline gap-1.5 font-bold">
                    <span className="text-xs font-bold text-red-500 font-mono">¥</span>
                    <span className="text-2xl font-black text-red-500 tracking-tight font-mono">{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-xs text-slate-400 line-through ml-1 font-mono">原价{product.originalPrice}</span>
                    )}
                  </div>
                  
                  {/* Want Count badge */}
                  {product.wantsCount && (
                    <div className="flex items-center gap-1 px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-100/40 rounded-full text-[10px] font-black self-center">
                      <MessageSquare className="w-3 h-3 text-emerald-500 fill-emerald-100" />
                      <span>{product.wantsCount}人想要</span>
                    </div>
                  )}
                </div>

                {/* Location indicator */}
                <div className="flex items-center gap-1.5 mt-3.5 pt-2 border-t border-slate-50/50 text-[10px] text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-slate-405 text-slate-400" />
                  <span className="line-clamp-1">{product.location}</span>
                </div>

              </div>

            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
}
