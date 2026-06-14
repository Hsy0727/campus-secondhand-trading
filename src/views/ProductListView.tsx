import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, SlidersHorizontal, ArrowUpDown, ChevronRight, Eye, Grid, List, Tag, HelpCircle, Check, Map, RefreshCw, Smartphone, Laptop, BookOpen, Trophy, Sparkles, Gamepad, Bike, Home as HomeIcon } from 'lucide-react';
import { mockCategories, mockProducts, mockSubCategories } from '../mockData';
import { Product, Category } from '../types';

interface ProductListViewProps {
  initialCategoryId: number | null;
  searchKeyword: string;
  onProductClick: (prodId: number) => void;
}

export default function ProductListView({
  initialCategoryId,
  searchKeyword,
  onProductClick
}: ProductListViewProps) {
  // Filters & Sorters State
  const [selectedCategory, setSelectedCategory] = useState<number | null>(initialCategoryId);
  const [localSearch, setLocalSearch] = useState('');
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [sortBy, setSortBy] = useState<'createdAt' | 'price' | 'priceDesc' | 'viewCount'>('createdAt');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Track expanded parent tree node ID for Categories
  const [expandedParents, setExpandedParents] = useState<Record<number, boolean>>({
    1: true, // Expand Phone/Digital by default
    2: true, // Expand Computer by default
  });

  const toggleParent = (pId: number) => {
    setExpandedParents(prev => ({ ...prev, [pId]: !prev[pId] }));
  };

  const getCategoryIcon = (id: number) => {
    const size = "w-4 h-4";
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

  // Extract first image helper
  const getFirstImage = (imagesStr: string) => {
    try {
      const parsed = JSON.parse(imagesStr);
      return parsed[0] || 'https://picsum.photos/300/300?random=default';
    } catch {
      return 'https://picsum.photos/300/300?random=default';
    }
  };

  // Date formatter
  const formatTime = (timeStr: string) => {
    const d = new Date(timeStr);
    return `${d.getMonth() + 1}月${d.getDate()}日`;
  };

  // Combined Filtering and Sorting Logic (REAL-TIME!)
  const filteredAndSortedProducts = useMemo(() => {
    let result = [...mockProducts];

    // 1. Category Filter (parent category or specific category ID match)
    if (selectedCategory && selectedCategory !== 0) {
      // Find subcategories belonging to this category
      const subCatIds = mockSubCategories
        .filter(sub => sub.parentId === selectedCategory)
        .map(sub => sub.id);
      
      result = result.filter(prod => {
        return prod.categoryId === selectedCategory || subCatIds.includes(prod.categoryId);
      });
    }

    // 2. Search Keyword Filter
    const query = (localSearch || searchKeyword || '').toLowerCase().trim();
    if (query) {
      result = result.filter(prod => 
        prod.title.toLowerCase().includes(query) || 
        prod.description.toLowerCase().includes(query) ||
        prod.location.toLowerCase().includes(query)
      );
    }

    // 3. Price Filter
    const min = parseFloat(priceMin);
    const max = parseFloat(priceMax);
    if (!isNaN(min)) {
      result = result.filter(prod => prod.price >= min);
    }
    if (!isNaN(max)) {
      result = result.filter(prod => prod.price <= max);
    }

    // 4. Sorting
    result.sort((a, b) => {
      switch (sortBy) {
        case 'price':
          return a.price - b.price;
        case 'priceDesc':
          return b.price - a.price;
        case 'viewCount':
          return b.viewCount - a.viewCount;
        case 'createdAt':
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });

    return result;
  }, [selectedCategory, searchKeyword, localSearch, priceMin, priceMax, sortBy]);

  // Pagination bounds
  const totalItems = filteredAndSortedProducts.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const paginatedProducts = useMemo(() => {
    const startIdx = (currentPage - 1) * itemsPerPage;
    return filteredAndSortedProducts.slice(startIdx, startIdx + itemsPerPage);
  }, [filteredAndSortedProducts, currentPage]);

  const resetAllFilters = () => {
    setSelectedCategory(null);
    setLocalSearch('');
    setPriceMin('');
    setPriceMax('');
    setSortBy('createdAt');
    setCurrentPage(1);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start">
      
      {/* 🛠️ SIDEBAR FILTER PANEL - High Aesthetics, Glassmorphism Cards */}
      <aside className="w-full lg:w-[260px] flex-shrink-0 space-y-6">
        
        {/* Category Tree Box */}
        <div className="bg-white/50 backdrop-blur-sm p-6 rounded-3xl shadow-sm border border-white/60 text-left">
          <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 mb-4">
            <h3 className="text-sm font-extrabold text-slate-800 flex items-center gap-2">
              <Tag className="w-4 h-4 text-emerald-500" />
              <span>全部分类</span>
            </h3>
            {selectedCategory && (
              <button 
                onClick={() => { setSelectedCategory(null); setCurrentPage(1); }}
                className="text-[10px] text-emerald-650 hover:text-emerald-700 font-extrabold cursor-pointer"
              >
                重置
              </button>
            )}
          </div>

          <div className="space-y-1">
            {/* Root Menu item */}
            <button
              onClick={() => { setSelectedCategory(null); setCurrentPage(1); }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === null 
                  ? 'bg-emerald-50 text-emerald-800 font-bold' 
                  : 'text-slate-600 hover:bg-white/80'
              }`}
            >
              <span>🌐 全部闲置宝贝</span>
              {selectedCategory === null && <Check className="w-3.5 h-3.5 text-emerald-600" />}
            </button>

            {/* Tree listing mapping categories */}
            {mockCategories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              const hasSubs = mockSubCategories.some(sub => sub.parentId === cat.id);
              const isExpanded = expandedParents[cat.id];

              return (
                <div key={cat.id} className="space-y-0.5">
                  <div className="flex items-center justify-between w-full">
                    <button
                      onClick={() => { setSelectedCategory(cat.id); setCurrentPage(1); }}
                      className={`flex-1 text-left flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                        isSelected 
                          ? 'bg-emerald-55 bg-emerald-50 text-emerald-800 font-extrabold' 
                          : 'text-slate-600 hover:bg-white/80'
                      }`}
                    >
                      <span className={`inline-flex items-center justify-center w-5 h-5 rounded-md ${cat.color ? cat.color.replace('indigo', 'emerald') : 'bg-slate-100 text-emerald-500'} shrink-0`}>
                        {getCategoryIcon(cat.id) || <span>{cat.icon}</span>}
                      </span>
                      <span>{cat.name}</span>
                    </button>
                    
                    {hasSubs && (
                      <button
                        onClick={() => toggleParent(cat.id)}
                        className="p-1 px-2.5 hover:bg-slate-100/50 text-slate-400 hover:text-slate-800 rounded-lg transition-colors cursor-pointer"
                      >
                        <ChevronRight className={`w-3.5 h-3.5 transform transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                      </button>
                    )}
                  </div>

                  {/* Subcategories */}
                  {hasSubs && isExpanded && (
                    <div className="pl-6 space-y-0.5 mt-0.5 border-l border-emerald-100 ml-5">
                      {mockSubCategories
                        .filter(sub => sub.parentId === cat.id)
                        .map(sub => {
                          const isSubSelected = selectedCategory === sub.id;
                          return (
                            <button
                              key={sub.id}
                              onClick={() => { setSelectedCategory(sub.id); setCurrentPage(1); }}
                              className={`w-full text-left flex items-center justify-between px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all ${
                                isSubSelected 
                                  ? 'bg-emerald-50 text-emerald-800 font-bold' 
                                  : 'text-slate-500 hover:bg-white/80 hover:text-slate-800'
                              }`}
                            >
                              <span>{sub.icon} {sub.name}</span>
                              {isSubSelected && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                            </button>
                          );
                        })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Price Slider Range Filter Box */}
        <div className="bg-white/50 backdrop-blur-sm p-6 rounded-3xl shadow-sm border border-white/60 text-left">
          <h3 className="text-sm font-black text-slate-800 flex items-center gap-2 pb-3.5 border-b border-slate-100 mb-4">
            <SlidersHorizontal className="w-4 h-4 text-emerald-500" />
            <span>价格区间</span>
          </h3>

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 font-bold font-mono">¥</span>
                <input
                  type="number"
                  placeholder="最低价"
                  value={priceMin}
                  onChange={(e) => { setPriceMin(e.target.value); setCurrentPage(1); }}
                  className="w-full pl-7 pr-2 py-2 bg-slate-100 border border-slate-100 rounded-xl text-xs font-bold outline-none focus:bg-white focus:border-emerald-400 transition-all font-mono text-slate-705"
                />
              </div>
              <span className="text-slate-300 font-bold">-</span>
              <div className="relative flex-1">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 font-bold font-mono">¥</span>
                <input
                  type="number"
                  placeholder="最高价"
                  value={priceMax}
                  onChange={(e) => { setPriceMax(e.target.value); setCurrentPage(1); }}
                  className="w-full pl-7 pr-2 py-2 bg-slate-100 border border-slate-100 rounded-xl text-xs font-bold outline-none focus:bg-white focus:border-emerald-400 transition-all font-mono text-slate-705"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-500 font-bold">
              <button 
                onClick={() => { setPriceMin(''); setPriceMax('100'); setCurrentPage(1); }}
                className="py-1 px-1.5 border border-slate-100 bg-white hover:border-emerald-400 hover:text-emerald-600 text-center transition-colors cursor-pointer"
              >
                ¥100以下
              </button>
              <button 
                onClick={() => { setPriceMin('100'); setPriceMax('500'); setCurrentPage(1); }}
                className="py-1 px-1.5 border border-slate-100 bg-white hover:border-emerald-400 hover:text-emerald-600 text-center transition-colors cursor-pointer"
              >
                ¥100 - ¥500
              </button>
              <button 
                onClick={() => { setPriceMin('500'); setPriceMax('2000'); setCurrentPage(1); }}
                className="py-1 px-1.5 border border-slate-100 bg-white hover:border-emerald-400 hover:text-emerald-600 text-center transition-colors cursor-pointer"
              >
                ¥500 - ¥2000
              </button>
              <button 
                onClick={() => { setPriceMin('2000'); setPriceMax(''); setCurrentPage(1); }}
                className="py-1 px-1.5 border border-slate-100 bg-white hover:border-emerald-400 hover:text-emerald-600 text-center transition-colors cursor-pointer"
              >
                ¥2000以上
              </button>
            </div>

            <button
              onClick={() => { setPriceMin(''); setPriceMax(''); setCurrentPage(1); }}
              className="w-full py-2 bg-slate-100 hover:bg-slate-200/60 text-slate-600 font-bold text-xs rounded-xl transition-all"
            >
              一键清空价格
            </button>
          </div>
        </div>

      </aside>

      {/* 🛍️ MAIN LIST PLAZA - Adaptive & Sleek View Switches */}
      <main className="flex-1 w-full space-y-6 text-left">
        
        {/* Info row with display/sort adjustments */}
        <div className="bg-white/50 backdrop-blur-sm p-4.5 rounded-3xl border border-white/60 shadow-sm flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
          
          <div className="flex flex-col text-left">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-black text-slate-800">在校好物广场</span>
              <span className="text-xs bg-emerald-50 text-emerald-800 font-extrabold px-2.5 py-0.5 rounded-full border border-emerald-100">
                共 {totalItems} 件闲置
              </span>
            </div>
            {selectedCategory && (
              <p className="text-[11px] text-slate-400 mt-0.5">
                当前分类: {mockCategories.find(c => c.id === selectedCategory)?.name || mockSubCategories.find(s=>s.id === selectedCategory)?.name || '子分区'}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Sort Dropdown */}
            <div className="flex items-center gap-1.5 bg-white/60 px-3 py-1.5 rounded-xl border border-slate-100 text-xs text-slate-650">
              <ArrowUpDown className="w-3.5 h-3.5 text-emerald-500" />
              <span className="font-extrabold shrink-0">排序：</span>
              <select
                value={sortBy}
                onChange={(e) => { setSortBy(e.target.value as any); setCurrentPage(1); }}
                className="bg-transparent border-none outline-none text-slate-800 font-black cursor-pointer text-xs"
              >
                <option value="createdAt">最新发布 ⏰</option>
                <option value="price">价格走低 📈</option>
                <option value="priceDesc">价格高配 📉</option>
                <option value="viewCount">最多人在看 🔥</option>
              </select>
            </div>

            {/* Layout switch buttons */}
            <div className="flex items-center bg-white/60 p-1.5 rounded-xl border border-slate-100">
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'list' 
                    ? 'bg-white shadow-sm text-emerald-600 font-bold' 
                    : 'text-slate-400 hover:text-slate-800'
                }`}
                title="列表视图"
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'grid' 
                    ? 'bg-white shadow-sm text-emerald-600 font-bold' 
                    : 'text-slate-400 hover:text-slate-800'
                }`}
                title="网格群落"
              >
                <Grid className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

        {/* Interactive Search keywords pills */}
        {(priceMin || priceMax || selectedCategory || searchKeyword) && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] uppercase font-black text-slate-400 tracking-wider">过滤条件:</span>
            {selectedCategory && (
              <span className="px-2.5 py-1 bg-emerald-50 border border-emerald-100 text-emerald-700 text-[10px] font-black rounded-lg flex items-center gap-1">
                分类匹配
                <button onClick={() => setSelectedCategory(null)} className="hover:text-red-500 font-black pointer-events-auto leading-none cursor-pointer">×</button>
              </span>
            )}
            {(priceMin || priceMax) && (
              <span className="px-2.5 py-1 bg-sky-50 border border-sky-100 text-sky-700 text-[10px] font-black rounded-lg flex items-center gap-1">
                价格: {priceMin || '0'} - {priceMax || '不限'}
                <button onClick={() => { setPriceMin(''); setPriceMax(''); }} className="hover:text-red-500 font-black pointer-events-auto leading-none">×</button>
              </span>
            )}
            <button 
              onClick={resetAllFilters}
              className="text-[10px] font-extrabold text-slate-400 hover:text-rose-500 flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" /> 一键清除
            </button>
          </div>
        )}

        {/* 📦 LIST OF PRODUCTS - Either Landscape lists or vertical grids */}
        <div className="relative min-h-[400px]">
          {paginatedProducts.length > 0 ? (
            <div className={viewMode === 'list' ? 'flex flex-col gap-5' : 'grid grid-cols-1 sm:grid-cols-2 gap-6'}>
              <AnimatePresence mode="popLayout">
                {paginatedProducts.map((product) => (
                  <motion.div
                    layoutId={`listing-item-${product.id}`}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    whileHover={{ 
                      y: -10, 
                      scale: 1.025,
                      boxShadow: "0 25px 45px -12px rgba(16, 185, 129, 0.08)",
                      borderColor: "#10b981",
                      transition: { type: "spring", stiffness: 350, damping: 14 }
                    }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onProductClick(product.id)}
                    key={product.id}
                    className={`bg-white border border-slate-100 rounded-3xl overflow-hidden cursor-pointer group transition-all duration-500 ${
                      viewMode === 'list' ? 'flex flex-col sm:flex-row items-stretch' : 'flex flex-col'
                    }`}
                  >
                    
                    {/* Left image container */}
                    <div className={`relative bg-slate-50 overflow-hidden flex-shrink-0 ${
                      viewMode === 'list' ? 'w-full sm:w-[240px] h-[190px] sm:h-[180px]' : 'w-full h-[200px]'
                    }`}>
                      <img
                        src={getFirstImage(product.images)}
                        alt={product.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      {/* Floating condition sticker */}
                      <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-amber-600 border border-amber-100 text-[10px] font-bold px-2.5 py-0.5 rounded-lg z-10 shadow-sm">
                        {product.condition}
                      </span>
                      {product.isUrgent && (
                        <span className="absolute bottom-3 left-3 bg-rose-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-lg z-10 shadow-sm">
                          ⚡ 毕业生急售
                        </span>
                      )}
                    </div>

                    {/* Right text container */}
                    <div className="p-5 flex-1 flex flex-col justify-between text-left">
                      
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <h4 className="text-[15px] sm:text-[17px] font-black text-slate-800 group-hover:text-emerald-600 transition-colors line-clamp-1 leading-snug">
                            {product.title}
                          </h4>
                          <span className="text-[10px] text-slate-400 font-bold font-mono">
                            {formatTime(product.createdAt)}
                          </span>
                        </div>
                        <p className="text-xs text-slate-550 text-slate-500 font-bold line-clamp-2 leading-relaxed">
                          {product.description}
                        </p>
                      </div>

                      {/* Middle row: Seller details & Campus Verification Status */}
                      <div className="flex items-center justify-between border-t border-dashed border-slate-100 pt-3 mt-3">
                        <div className="flex items-center gap-2">
                          <img
                            src={product.seller.avatar}
                            alt={product.seller.name}
                            className="w-6.5 h-6.5 rounded-full object-cover ring-1 ring-slate-100"
                          />
                          <div className="flex flex-col text-[10px] leading-3 text-left">
                            <span className="font-extrabold text-slate-700 flex items-center gap-0.5">
                              {product.seller.name}
                              {product.seller.verified && (
                                <span className="inline-block w-2.5 h-2.5 bg-emerald-500 rounded-full border border-white" title="已实名学生证" />
                              )}
                            </span>
                            <span className="text-slate-400 font-bold">{product.seller.college}</span>
                          </div>
                        </div>

                        {/* Location */}
                        <div className="flex items-center gap-1 text-[10px] text-slate-450 font-bold">
                          <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                          <span className="line-clamp-1 max-w-[120px]">{product.location}</span>
                        </div>
                      </div>

                      {/* Pricing row */}
                      <div className="flex items-baseline justify-between mt-3">
                        <div className="flex items-baseline gap-1">
                          <span className="text-[11px] font-bold text-red-500 font-mono">¥</span>
                          <span className="text-xl sm:text-2xl font-black text-red-500 tracking-tight font-mono">{product.price}</span>
                          {product.originalPrice && (
                            <span className="text-[10px] text-slate-400 line-through ml-1.5 font-mono">
                              原价{product.originalPrice}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-3 text-[10px] font-extrabold text-slate-400">
                          <span className="flex items-center gap-1">
                            <Eye className="w-3.5 h-3.5 text-slate-400" /> {product.viewCount}人看
                          </span>
                          {product.wantsCount && (
                            <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded font-black">
                              {product.wantsCount}人想要
                            </span>
                          )}
                        </div>
                      </div>

                    </div>

                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="py-20 flex flex-col items-center justify-center bg-white border border-dashed border-slate-150 rounded-3xl text-slate-400">
              <span className="text-5xl mb-4">🔍</span>
              <p className="text-sm font-black text-slate-700">没有搜到符合该条件的二手好物</p>
              <p className="text-xs text-slate-400 mt-1">换个分类、清空价格筛选或者换搜“iPad”、“考研机械”试试看吧！</p>
              <button
                onClick={resetAllFilters}
                className="mt-6 px-6 py-2.5 bg-gradient-to-tr from-amber-400 to-emerald-500 text-slate-900 font-extrabold text-xs rounded-full shadow-md active:scale-95 transition-all cursor-pointer"
              >
                重置搜索广场
              </button>
            </div>
          )}
        </div>

        {/* 🎛️ PAGINATION CONTROLLER - Modern rounded elements */}
        {totalPages > 1 && (
          <div className="pt-8 flex items-center justify-center gap-1.5">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              className="px-3.5 py-2 bg-white rounded-xl border border-slate-100 text-xs font-bold text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50/50 transition-colors cursor-pointer"
            >
              前一页
            </button>
            
            {Array.from({ length: totalPages }, (_, idx) => {
              const pNum = idx + 1;
              return (
                <button
                  key={pNum}
                  onClick={() => setCurrentPage(pNum)}
                  className={`w-9 h-9 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    currentPage === pNum
                      ? 'bg-gradient-to-tr from-amber-400 to-emerald-500 text-slate-900 shadow-md'
                      : 'bg-white border border-slate-100 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {pNum}
                </button>
              );
            })}

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              className="px-3.5 py-2 bg-white rounded-xl border border-slate-150 text-xs font-bold text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50/50 transition-colors"
            >
              后一页
            </button>
          </div>
        )}

      </main>

    </div>
  );
}
