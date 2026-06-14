import { useState } from 'react';
import { Copy, Check, FileCode, Sliders, Palette, Zap, Sparkles, AlertCircle } from 'lucide-react';

export default function CssGuide() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const techHighlights = [
    {
      icon: <Palette className="w-5 h-5 text-indigo-500" />,
      title: '现代化配色方案',
      desc: '打破单调的原生灰色背景。引入极具校园活力的靛蓝、紫罗兰与亮粉色镜面（from-indigo-600 to-violet-500）作为主轴色。搭配轻盈微透的玻璃质感面板，形成具有次世代感官的年轻化冲击。'
    },
    {
      icon: <Zap className="w-5 h-5 text-pink-500" />,
      title: '高阶微动力学 (Animations)',
      desc: '用平滑的 transition 与 translateY 微位移取代死板显隐。卡片在 hover 时加入轻缓上浮 (-6px) 以及扩散阴影 (shadow-indigo-500/12)，配合图片微微缩放 (scale-105)，引导视觉流向。'
    },
    {
      icon: <Sliders className="w-5 h-5 text-violet-500" />,
      title: '高拟态卡片与标签设计 (Card Aesthetics)',
      desc: '运用超大圆角（rounded-3xl）、隐形极细边界线（border-slate-100/60）。首创“学生认证”贴纸图标与“想要数量”勋章（wantsCount），激发交易信任与从众心智，非常互联网范儿。'
    }
  ];

  // Modified Home.vue code optimized with Element Plus + tailwind/modern designs
  const homeOptimizedCode = `<template>
  <div class="home-page min-h-screen bg-gray-50/50 pb-16">
    <Header />
    
    <!-- 🚀 优化一：大圆角与高级投影的 Banner 轮播 -->
    <div class="banner max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div class="carousel-container rounded-3xl overflow-hidden shadow-2xl relative">
        <el-carousel height="380px" indicator-position="outside" class="modern-carousel">
          <el-carousel-item v-for="item in bannerList" :key="item.id" class="relative">
            <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10" />
            <img :src="item.image" :alt="item.title" class="banner-img w-full h-full object-cover transition-transform duration-1000 transform hover:scale-105" />
            
            <div class="absolute bottom-10 left-10 z-20 text-left">
              <span class="px-3 py-1 bg-amber-400 text-black text-xs font-black rounded-full uppercase tracking-wider mb-3 inline-block">CAMPUS SWAP</span>
              <h2 class="text-3xl font-black text-white filter drop-shadow-md">{{ item.title }}</h2>
            </div>
          </el-carousel-item>
        </el-carousel>
      </div>
    </div>

    <div class="content max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      
      <!-- 🚀 优化二：高拟态多彩背景圆环 ＋ 现代矢量 icon 呼吸感分类菜单 -->
      <div class="categories bg-white/60 backdrop-blur-md p-8 rounded-[24px] shadow-sm border border-slate-100">
        <div class="section-title-wrapper mb-6 flex flex-col text-left">
          <h3 class="section-title text-base font-black text-slate-800 flex items-center gap-2">🎪 闲置市集分类</h3>
          <span class="text-xs text-slate-400 font-medium">一键筛选低碳生活好物，快速探索师兄师姐的精选推荐</span>
        </div>
        <div class="category-grid grid grid-cols-4 sm:grid-cols-4 lg:grid-cols-8 gap-6">
          <div 
            v-for="category in categories" 
            :key="category.id" 
            class="category-item flex flex-col items-center cursor-pointer group"
            @click="goToCategory(category.id)"
          >
            <!-- 潮流色彩感知圆槽 ＋ 矢量高精度渲染 -->
            <div 
              :class="[
                'category-icon-wrapper w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center text-3xl transition-all duration-300 group-hover:scale-110 shadow-xs border',
                category.id === 1 ? 'bg-indigo-50 border-indigo-100 text-indigo-600 group-hover:shadow-indigo-100/30' :
                category.id === 2 ? 'bg-sky-50 border-sky-100 text-sky-600 group-hover:shadow-sky-100/30' :
                category.id === 3 ? 'bg-emerald-50 border-emerald-100 text-emerald-600 group-hover:shadow-emerald-100/30' :
                category.id === 4 ? 'bg-amber-50 border-amber-100 text-amber-600 group-hover:shadow-amber-100/30' :
                category.id === 5 ? 'bg-rose-50 border-rose-100 text-rose-600 group-hover:shadow-rose-100/30' :
                category.id === 6 ? 'bg-violet-50 border-violet-100 text-violet-600 group-hover:shadow-violet-100/30' :
                category.id === 7 ? 'bg-orange-50 border-orange-100 text-orange-600 group-hover:shadow-orange-100/30' :
                'bg-teal-50 border-teal-100 text-teal-600 group-hover:shadow-teal-100/30'
              ]"
            >
              <!-- 动态矢量组件，支持 Icon 渲染，备用 emoji 优雅容灾 -->
              <component :is="getCategoryIconComponent(category.id)" class="w-6 h-6 stroke-[2]" v-if="getCategoryIconComponent" />
              <span v-else>{{ category.icon }}</span>
            </div>
            <span class="text-xs font-bold text-slate-500 mt-2 group-hover:text-indigo-600 transition-colors">{{ category.name }}</span>
          </div>
        </div>
      </div>

      <!-- 🚀 优化三：Bento格调的瀑布商品流，极拟闲鱼闲置质感 -->
      <div class="hot-products bg-transparent">
        <div class="section-header flex justify-between items-center mb-6">
          <div class="text-left">
            <h3 class="section-title text-lg font-black text-gray-950 flex items-center gap-1.5">
              🔥 热门推荐好物
              <span class="text-[10px] bg-rose-500 text-white font-black px-2 py-0.5 rounded-full">HOT</span>
            </h3>
          </div>
          <a href="/products" class="view-more text-xs font-bold text-gray-500 hover:text-amber-500 transition-colors bg-white px-4 py-2 rounded-full border border-gray-150">查看更多宝贝 →</a>
        </div>
        
        <div class="product-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div 
            v-for="product in hotProducts" 
            :key="product.id" 
            class="product-card bg-white rounded-3xl overflow-hidden border border-gray-100/80 shadow-sm hover:shadow-[0_20px_45px_rgba(234,179,8,0.12)] hover:translate-y-[-6px] transition-all duration-300 flex flex-col justify-between cursor-pointer group"
            @click="goToDetail(product.id)"
          >
            <div class="product-image w-full h-[220px] overflow-hidden relative">
              <img :src="getFirstImage(product.images)" :alt="product.title" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108" />
              <!-- 精美极客标签 -->
              <span class="absolute top-3 left-3 bg-black/70 backdrop-blur-md text-white text-[10px] font-black tracking-wider px-2.5 py-0.5 rounded-full">
                {{ product.condition || '95新' }}
              </span>
            </div>
            
            <div class="product-info-wrapper p-5 flex-1 flex flex-col justify-between text-left">
              <div>
                <h4 class="product-title text-base font-extrabold text-gray-900 group-hover:text-amber-500 leading-snug line-clamp-2 transition-colors">{{ product.title }}</h4>
                <p class="text-xs text-gray-400 mt-1 line-clamp-1 font-medium">{{ product.description }}</p>
              </div>

              <!-- 亮点：卡片内部融入卖家信用，提升流转转化率 -->
              <div class="seller-line flex items-center justify-between border-t border-b border-gray-50 py-3 my-3">
                <div class="flex items-center gap-1.5">
                  <span class="text-xs font-black text-gray-700">在校认证学生</span>
                </div>
                <span class="text-[10px] bg-emerald-50 text-emerald-600 font-extrabold px-1.5 py-0.5 rounded">学信网认证</span>
              </div>

              <div class="product-footer-section flex justify-between items-baseline">
                <div class="price-container flex items-baseline">
                  <span class="text-xs font-mono text-rose-500 font-black">¥</span>
                  <span class="text-2xl font-mono text-rose-500 font-black tracking-tight">{{ product.price }}</span>
                </div>
                <span class="product-location text-[10px] text-gray-400 flex items-center gap-1">📍 {{ product.location }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>`;

  const headerOptimizedCode = `<template>
  <!-- 🚀 优化一：磨砂玻璃微透感，顶置吸顶导航 -->
  <header class="header sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-gray-100/50 shadow-sm transition-all duration-300">
    <div class="header-content max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
      
      <!-- 🚀 优化二：潮流渐变文字 Logo、双语标签 -->
      <div class="logo flex items-center gap-2.5 cursor-pointer group" @click="goHome">
        <div class="logo-box w-10 h-10 bg-gradient-to-tr from-amber-400 via-orange-500 to-rose-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/10 group-hover:scale-110 transition-transform">
          <span class="logo-icon text-xl">🎒</span>
        </div>
        <div class="flex flex-col text-left">
          <span class="logo-text text-lg font-black tracking-tight bg-gradient-to-r from-indigo-500 via-violet-500 to-pink-500 bg-clip-text text-transparent">
            小黄闲派
          </span>
          <span class="logo-sub text-[9px] text-gray-400 tracking-widest -mt-0.5 font-bold">CAMPUS SWAP</span>
        </div>
      </div>
      
      <!-- 🚀 优化三：Element胶囊搜索，高拟态阴影边框 -->
      <div class="search-bar flex-1 max-w-md mx-8 relative">
        <el-input 
          v-model="searchKeyword" 
          placeholder="搜索学姐真题笔记、二手电摩..." 
          class="search-input-capsule font-semibold"
          @keyup.enter="handleSearch"
        >
          <template #prefix>
            <el-icon class="text-gray-400"><Search /></el-icon>
          </template>
        </el-input>
        <el-button 
          type="primary" 
          class="absolute right-1 top-1/2 -translate-y-1/2 search-btn rounded-full bg-gradient-to-r from-amber-400 to-orange-500 border-none font-bold scale-90 px-5 text-white shadow-md"
          @click="handleSearch"
        >
          搜索
        </el-button>
      </div>
      
      <!-- 🚀 优化四：毛玻璃链接导航与学生登录态卡片 -->
      <nav class="nav-items flex items-center gap-2">
        <a href="/" class="nav-link px-4 py-2 rounded-full text-xs font-bold text-gray-600 hover:text-amber-500 hover:bg-amber-450/5 transition-all">首页</a>
        <a href="/products" class="nav-link px-4 py-2 rounded-full text-xs font-bold text-gray-600 hover:text-amber-500 hover:bg-amber-450/5 transition-all">全部宝贝</a>
        
        <template v-if="isLoggedIn">
          <!-- “发布闲置” 变为呼吸能量按钮 -->
          <a href="/products/publish" class="publish-btn flex items-center gap-1 px-5 py-2.5 bg-gradient-to-r from-amber-400 to-orange-500 text-white font-extrabold text-xs rounded-full shadow-lg hover:shadow-orange-400/20 active:scale-95 transition-all">
            ✨ 发布闲置
          </a>
          <a href="/chat" class="message-link relative p-2 text-gray-500 hover:text-amber-500 rounded-full hover:bg-gray-50 transition-colors">
            💬 消息
            <span class="dot absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full animate-ping" />
          </a>
          
          <div class="profile-card flex items-center gap-2 pl-3 border-l border-gray-100">
            <img :src="user.avatar || defaultAvatar" alt="头像" class="avatar w-9 h-9 rounded-full ring-2 ring-amber-400/40 object-cover" />
          </div>
        </template>
        
        <template v-else>
          <a href="/auth/login" class="login-link text-xs font-black text-gray-600 px-4 py-2 hover:text-amber-500 transition-colors">登录</a>
          <a href="/auth/register" class="register-pill px-5 py-2.5 bg-black hover:bg-gray-800 text-white font-extrabold text-xs rounded-full transition-all">极速注册</a>
        </template>
      </nav>
    </div>
  </header>
</template>`;

  const productListOptimizedCode = `<template>
  <div class="product-list-page min-h-screen bg-gray-50/50 pb-16">
    <Header />
    
    <div class="content max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex gap-8">
      
      <!-- 🚀 优化一：双层拟物过滤器侧边栏 -->
      <aside class="sidebar w-[260px] flex-shrink-0 space-y-6 text-left">
        <div class="filter-section bg-white p-6 rounded-[24px] border border-gray-100 shadow-sm">
          <h3 class="flex items-center gap-2 text-sm font-black text-gray-950 pb-3 border-b border-gray-50 mb-3">
            📚 商品精细分类
          </h3>
          <el-tree 
            :data="categoryTree" 
            :props="treeProps"
            :default-expanded-keys="[0]"
            @node-click="handleCategoryClick"
            class="modern-el-tree"
          />
        </div>
        
        <div class="filter-section bg-white p-6 rounded-[24px] border border-gray-100 shadow-sm">
          <h3 class="flex items-center gap-2 text-sm font-black text-gray-950 pb-3 border-b border-gray-50 mb-4">
            💰 价格区间限额
          </h3>
          <div class="price-filter flex items-center gap-2 mb-4">
            <el-input v-model="priceMin" placeholder="最低" class="rounded-xl" />
            <span class="price-separator text-gray-300 font-bold">-</span>
            <el-input v-model="priceMax" placeholder="最高" class="rounded-xl" />
          </div>
          <el-button 
            type="primary" 
            class="w-full bg-gradient-to-r from-amber-400 to-orange-500 border-none rounded-xl text-xs font-bold text-white shadow-md"
            @click="applyPriceFilter"
          >
            应用筛选
          </el-button>
        </div>
      </aside>
      
      <!-- 🚀 优化二：现代排序面板与毛玻璃横幅卡片 -->
      <div class="main-content flex-1 text-left space-y-6">
        <div class="search-header bg-white p-4.5 rounded-[24px] border border-gray-100 shadow-sm flex justify-between items-center">
          <div class="search-info">
            <span class="text-xs text-gray-500 font-bold">共找到 <strong class="text-amber-500">{{ total }}</strong> 件在校商品</span>
          </div>
          
          <div class="sort-options flex items-center gap-2 text-xs font-extrabold text-gray-500 bg-gray-50 p-2 rounded-xl border border-gray-100">
            <span>排序方式：</span>
            <select v-model="sortBy" @change="handleSort" class="bg-transparent text-gray-800 font-extrabold outline-none border-none cursor-pointer">
              <option value="createdAt">最新发布 ⏰</option>
              <option value="price">价格走低 📈</option>
              <option value="priceDesc">价格走高 📉</option>
              <option value="viewCount">最多人在看 🔥</option>
            </select>
          </div>
        </div>
        
        <!-- 🚀 优化三：横向流（Landscape）卖家互动式列表卡片 -->
        <div class="product-list flex flex-col gap-5">
          <div 
            v-for="product in products" 
            :key="product.id" 
            class="product-card flex bg-white border border-gray-100/80 rounded-3xl overflow-hidden hover:shadow-[0_20px_45px_rgba(0,0,0,0.06)] hover:border-amber-200 transition-all duration-300 cursor-pointer group"
            @click="goToDetail(product.id)"
          >
            <div class="product-image w-[240px] h-[180px] overflow-hidden flex-shrink-0 relative">
              <img :src="getFirstImage(product.images)" :alt="product.title" class="w-full h-full object-cover transition-transform duration-750 group-hover:scale-105" />
              <span class="absolute top-3 left-3 bg-black/75 text-white text-[10px] font-black tracking-wider px-2.5 py-0.5 rounded-full">
                {{ product.condition || '95新' }}
              </span>
            </div>
            
            <div class="product-info flex-1 p-5 flex flex-col justify-between">
              <div class="space-y-1.5">
                <div class="flex justify-between items-center">
                  <h4 class="product-title text-lg font-black text-gray-950 group-hover:text-amber-500 transition-colors leading-snug">{{ product.title }}</h4>
                  <span class="product-time text-[10px] text-gray-400 font-mono">{{ formatTime(product.createdAt) }}</span>
                </div>
                <p class="product-desc text-xs text-gray-500 font-medium leading-relaxed line-clamp-2">{{ product.description }}</p>
              </div>
              
              <!-- 嵌入校区地标 badge 与 卖家学生签名 -->
              <div class="product-footer-row flex items-center justify-between border-t border-dashed border-gray-100 pt-3 mt-3">
                <div class="seller-bubble flex items-center gap-2">
                  <span class="text-xs font-black text-gray-700">在校认证买家推荐</span>
                </div>
                
                <div class="price-and-action flex items-center gap-4">
                  <span class="product-price text-2xl font-mono text-rose-500 font-black">¥{{ product.price }}</span>
                  <span class="product-location text-[10px] text-gray-400 flex items-center gap-1">📍 {{ product.location }}</span>
                </div>
              </div>

            </div>
          </div>
        </div>
        
        <!-- 卡哇伊年轻化分页 -->
        <el-pagination
          :current-page="currentPage"
          :page-size="pageSize"
          :total="total"
          @current-change="handlePageChange"
          layout="prev, pager, next"
          class="modern-pagination mt-8"
        />
      </div>
    </div>
    
    <Footer />
  </div>
</template>`;

  return (
    <div className="space-y-10 text-left">
      
      {/* Upper overview intro */}
      <section className="bg-gradient-to-tr from-slate-900 via-indigo-950 to-violet-900 text-white p-8 rounded-3xl relative overflow-hidden shadow-xl border border-white/10">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-[80px]" />
        
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-full text-xs font-semibold text-indigo-300 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Developer Codebase Optimizations</span>
          </div>
          <h2 className="text-xl sm:text-3xl font-bold">
            Vue 3 + Element Plus + Tailwind 优化大礼包 🎁
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed font-medium">
            我们提取了本次 React 版的设计亮点，并将其翻译成了你最顺手的 <strong>Vue 3 ＋ Element Plus ＋ Tailwind CSS</strong> 的代码写法。
            请点击下方对应的组件卡片，复制代码进行渐近式升级整合，效果将与我们展示的一模一样！
          </p>
        </div>
      </section>

      {/* Grid detailing design features */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {techHighlights.map((hl, i) => (
          <div key={i} className="bg-white/60 backdrop-blur-md p-5 rounded-2xl border border-white/80 shadow-sm flex gap-4 items-start">
            <div className="p-3 rounded-xl bg-slate-100/50 shrink-0">
              {hl.icon}
            </div>
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-slate-800">{hl.title}</h4>
              <p className="text-[11px] text-slate-550 text-slate-500 leading-relaxed font-semibold">{hl.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Tabs with code blocks */}
      <section className="bg-white/65 backdrop-blur-md rounded-3xl border border-white/80 shadow-sm overflow-hidden">
        <div className="bg-indigo-55/25 bg-slate-50 border-b border-slate-100 p-6">
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
            <FileCode className="w-4 h-4 text-indigo-500" />
            <span>全量 Vue 3 核心组件优化对比库</span>
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5 font-medium">单击下方各标签卡片，拷下对应的改进后 Vue 三大件代码</p>
        </div>

        {/* Home component segment */}
        <div className="p-6 space-y-8 bg-white/40">
          
          {/* Header Opt Block */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold px-3.5 py-1.5 bg-indigo-50 text-indigo-700 rounded-lg">
                1. 改进后的 导航栏 Header.vue
              </span>
              <button
                onClick={() => handleCopy(headerOptimizedCode, 1)}
                className="px-3.5 py-1.5 bg-slate-900 hover:bg-indigo-600 text-white font-bold text-xs rounded-lg shadow-sm flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
              >
                {copiedIndex === 1 ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span>已复制到剪切板!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>复制代码</span>
                  </>
                )}
              </button>
            </div>
            <pre className="max-h-[300px] overflow-y-auto text-[10px] text-slate-200 font-mono bg-slate-950 p-4.5 rounded-2xl border border-slate-800 text-left select-all leading-normal">
              <code>{headerOptimizedCode}</code>
            </pre>
          </div>

          {/* Home Page Block */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold px-3.5 py-1.5 bg-violet-50 text-violet-700 rounded-lg">
                2. 改进后的 首页 Home.vue
              </span>
              <button
                onClick={() => handleCopy(homeOptimizedCode, 2)}
                className="px-3.5 py-1.5 bg-slate-900 hover:bg-indigo-600 text-white font-bold text-xs rounded-lg shadow-sm flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
              >
                {copiedIndex === 2 ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span>已复制到剪切板!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>复制代码</span>
                  </>
                )}
              </button>
            </div>
            <pre className="max-h-[300px] overflow-y-auto text-[10px] text-slate-200 font-mono bg-slate-950 p-4.5 rounded-2xl border border-slate-800 text-left select-all leading-normal">
              <code>{homeOptimizedCode}</code>
            </pre>
          </div>

          {/* ProductList Opt Block */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold px-3.5 py-1.5 bg-pink-50 text-pink-700 rounded-lg">
                3. 改进后的 列表页 ProductList.vue
              </span>
              <button
                onClick={() => handleCopy(productListOptimizedCode, 3)}
                className="px-3.5 py-1.5 bg-slate-900 hover:bg-indigo-600 text-white font-bold text-xs rounded-lg shadow-sm flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
              >
                {copiedIndex === 3 ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span>已复制到剪切板!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>复制代码</span>
                  </>
                )}
              </button>
            </div>
            <pre className="max-h-[300px] overflow-y-auto text-[10px] text-slate-200 font-mono bg-slate-950 p-4.5 rounded-2xl border border-slate-800 text-left select-all leading-normal">
              <code>{productListOptimizedCode}</code>
            </pre>
          </div>

        </div>
      </section>

      {/* Element Plus customized style suggestions */}
      <section className="bg-indigo-50/40 border border-indigo-100/60 rounded-3xl p-6 flex gap-4 text-indigo-900">
        <AlertCircle className="w-6 h-6 shrink-0 mt-0.5 text-indigo-600" />
        <div className="space-y-1.5 text-xs">
          <h4 className="font-bold text-indigo-900">💡 接入提醒事项</h4>
          <p className="leading-relaxed text-indigo-805 text-indigo-800/90 font-medium">
            以上的 Tailwind CSS 代码写法在 Vue 3 ＋ Vite 运行环境中，需要配合 <strong>@tailwindcss/vite</strong> 插件工作。
            另外，为了使 Element Plus 的输入框 (如 <code className="bg-indigo-50 px-1 py-0.5 rounded font-bold text-indigo-700">el-input</code>) 具有我们演示的圆角胶囊与软阴影，你可以直接在全局 CSS （如 <code className="bg-indigo-50 px-1 py-0.5 rounded font-bold text-indigo-700">src/index.css</code>）中追加以下极简覆盖规则：
          </p>
          <pre className="mt-3 bg-slate-950 text-slate-300 p-3.5 rounded-xl font-mono text-[10px] leading-relaxed border border-slate-900">
{`.el-input__wrapper {
  background-color: #f1f5f9 !important;
  border-radius: 9999px !important;
  padding-left: 1rem !important;
  box-shadow: none !important;
  border: 2px solid transparent !important;
  transition: all 0.3s !important;
}
.el-input__wrapper.is-focus, .el-input__wrapper:hover {
  background-color: white !important;
  border-color: #6366f1 !important; /* 经典靛蓝边框 */
  box-shadow: 0 4px 12px rgba(99,102,241,0.1) !important;
}`}
          </pre>
        </div>
      </section>

    </div>
  );
}
