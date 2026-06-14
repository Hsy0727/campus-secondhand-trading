import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ShoppingBag, MessageSquare, PlusCircle, User, Award, Moon, Sun, Menu, X, BookOpen, Trash2, Send, Check, MapPin, Calendar, ShieldCheck, CheckCircle2, ChevronRight, AlertCircle } from 'lucide-react';
import { User as UserType } from '../types';

interface HeaderProps {
  currentView: 'home' | 'products' | 'docs';
  onNavigate: (view: 'home' | 'products' | 'docs') => void;
  searchKeyword: string;
  onSearch: (keyword: string) => void;
  isLoggedIn: boolean;
  onLoginToggle: () => void;
  currentUser: UserType | null;
  onPublishClick: () => void;
}

export default function Header({
  currentView,
  onNavigate,
  searchKeyword,
  onSearch,
  isLoggedIn,
  onLoginToggle,
  currentUser,
  onPublishClick
}: HeaderProps) {
  const [localSearch, setLocalSearch] = useState(searchKeyword);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Popover state triggers
  const [chatOpen, setChatOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);

  // Selected chat details
  const [activeChatId, setActiveChatId] = useState<number | null>(null);
  const [chatMessageInput, setChatMessageInput] = useState("");

  // Live simulation chat threads
  const [chatThreads, setChatThreads] = useState([
    {
      id: 1,
      sender: "林静雅",
      college: "计算机学院 · 研一",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120",
      itemTitle: "小熊双层多功能电煮锅 1.5L",
      tag: "研一学姐",
      messages: [
        { sender: "林静雅", text: "学弟你好，电煮锅火力很强大，宿舍不跳闸，特别方便组件齐全！", time: "16:20" },
        { sender: "林静雅", text: "今晚7点半我在二食堂或者博学楼下面交，你跑一趟方便吗？", time: "16:22" }
      ],
      unread: true
    },
    {
      id: 2,
      sender: "卓越",
      college: "机械工程学院 · 大四",
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=120",
      itemTitle: "考研专业课手写历年真题解析",
      tag: "考研学长",
      unread: true,
      messages: [
        { sender: "卓越", text: "师弟，1800 那个 iPad 价格实在没法刀了，不过我可以给你附赠绝版真题资料！", time: "昨天" },
        { sender: "卓越", text: "如果你确定想要，咱们今天下午在图书馆主楼大厅碰个头，当场验货？", time: "昨天" }
      ]
    }
  ]);

  // Shopping Bag Items with interactive remove & booking
  const [bagItems, setBagItems] = useState([
    {
      id: 101,
      title: "肖秀荣2026考研政治 1000题全套 (全新精装版)",
      price: 25,
      sellerName: "王思齐",
      sellerCollege: "马克思主义学院 · 研三",
      image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=200",
      booked: false
    },
    {
      id: 102,
      title: "小熊双层多功能迷你电煮锅 (1.5L 适合煮方便面)",
      price: 39,
      sellerName: "林静雅",
      sellerCollege: "计算机学院 · 研一",
      image: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=200",
      booked: false
    }
  ]);

  // Success receipts for bookings
  const [successReceipt, setSuccessReceipt] = useState<string | null>(null);

  const handleSendReply = (threadId: number) => {
    if (!chatMessageInput.trim()) return;
    
    // Add msg
    setChatThreads(prev => prev.map(t => {
      if (t.id === threadId) {
        return {
          ...t,
          unread: false,
          messages: [
            ...t.messages,
            { sender: "我", text: chatMessageInput.trim(), time: "刚刚" }
          ]
        };
      }
      return t;
    }));
    
    const sentText = chatMessageInput.trim();
    setChatMessageInput("");

    // Simulate reply from seller after a short duration
    setTimeout(() => {
      setChatThreads(prev => prev.map(t => {
        if (t.id === threadId) {
          return {
            ...t,
            messages: [
              ...t.messages,
              { sender: t.sender, text: `学弟，收到啦！“${sentText}”没问题。那今晚我们就按约定的地方见面，不见不散哈！校区面交安全第一。👋`, time: "刚刚" }
            ]
          };
        }
        return t;
      }));
    }, 1200);
  };

  const handleRemoveBagItem = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setBagItems(prev => prev.filter(item => item.id !== id));
  };

  const handleBookAllItems = () => {
    const safetyCode = "XIANPAI-" + Math.floor(100000 + Math.random() * 900000);
    setSuccessReceipt(safetyCode);
    setBagItems(prev => prev.map(item => ({ ...item, booked: true })));
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(localSearch);
    onNavigate('products');
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/70 border-b border-white/20 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo - Young & Energetic with Gradation */}
          <div 
            onClick={() => { onNavigate('home'); onSearch(''); setLocalSearch(''); }}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-xl overflow-hidden border border-yellow-200 shadow-sm bg-white p-0.5 group-hover:scale-110 transition-transform duration-300 flex items-center justify-center">
              <img 
                src="/src/assets/images/app_logo_1781454475967.jpg" 
                alt="小黄闲派 Logo" 
                className="w-full h-full object-cover rounded-lg"
                referrerPolicy="no-referrer" 
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-black tracking-tight bg-gradient-to-r from-amber-500 to-emerald-500 bg-clip-text text-transparent group-hover:brightness-105 transition-all">
                小黄闲派
              </span>
              <span className="text-[10px] text-slate-400 font-bold tracking-widest -mt-1 block">XIAOHUANG XIANPAI</span>
            </div>
          </div>

          {/* Search Bar - Modern Rounded Capsule */}
          <form 
            onSubmit={handleSearchSubmit}
            className="hidden md:flex flex-1 max-w-md mx-6 group relative"
          >
            <div className="relative w-full">
              <input
                type="text"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder="搜索你想要的学长好物..."
                className="w-full pl-11 pr-24 py-2.5 bg-slate-100/80 hover:bg-slate-200/50 focus:bg-white border-none focus:ring-2 focus:ring-indigo-450 rounded-full text-sm text-slate-700 placeholder-slate-400 outline-none transition-all duration-300"
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                <Search className="w-4 h-4" />
              </div>
              <button 
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 px-5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-full shadow-md shadow-indigo-100 active:scale-95 transition-all"
              >
                搜索
              </button>
            </div>
          </form>

          {/* Nav Items - Cool aesthetics */}
          <nav className="hidden lg:flex items-center gap-1">
            <button
              onClick={() => { onNavigate('home'); onSearch(''); setLocalSearch(''); }}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                currentView === 'home'
                  ? 'bg-gradient-to-r from-indigo-50 to-violet-50 text-indigo-600 font-bold'
                  : 'text-slate-500 hover:bg-white/50 hover:text-indigo-600'
              }`}
            >
              首页
            </button>
            <button
              onClick={() => onNavigate('products')}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                currentView === 'products'
                  ? 'bg-gradient-to-r from-indigo-50 to-violet-50 text-indigo-600 font-bold'
                  : 'text-slate-500 hover:bg-white/50 hover:text-indigo-600'
              }`}
            >
              淘宝贝
            </button>
            <button
              onClick={() => onNavigate('docs')}
              className={`px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-1.5 transition-all duration-300 ${
                currentView === 'docs'
                  ? 'bg-indigo-100/70 text-indigo-700 font-bold border border-indigo-200/40'
                  : 'text-slate-500 hover:bg-white/50 hover:text-indigo-600'
              }`}
            >
              <BookOpen className="w-4 h-4 text-indigo-600" />
              <span>UI 优选方案 (VUE版代码)</span>
              <span className="inline-block w-2 h-2 rounded-full bg-indigo-600 animate-pulse" />
            </button>
          </nav>

          {/* User Section & Functional Triggers */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onPublishClick}
              className="flex items-center gap-1.5 px-5 py-2.5 bg-gradient-to-tr from-indigo-600 to-violet-500 hover:from-indigo-700 hover:to-violet-600 text-white font-bold text-sm rounded-full shadow-md shadow-indigo-100 hover:shadow-lg active:scale-95 transition-all duration-300"
            >
              <PlusCircle className="w-4 h-4" />
              <span>发布商品</span>
            </button>

            {isLoggedIn ? (
              <div className="flex items-center gap-2 sm:gap-3.5">
                {/* Interactive Chat Message Popover */}
                <div className="relative">
                  <motion.button 
                    onClick={() => { setChatOpen(!chatOpen); setBagOpen(false); }}
                    whileHover={{ scale: 1.15, y: -2 }}
                    whileTap={{ scale: 0.92 }}
                    className="relative p-2 rounded-full hover:bg-slate-50 cursor-pointer transition-colors focus:outline-none"
                  >
                    <MessageSquare className={`w-5.5 h-5.5 transition-colors ${chatOpen ? 'text-indigo-600' : 'text-slate-500 hover:text-indigo-600'}`} />
                    {chatThreads.some(t => t.unread) && (
                      <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-indigo-600 border-2 border-white rounded-full animate-pulse" />
                    )}
                  </motion.button>

                  <AnimatePresence>
                    {chatOpen && (
                      <motion.div 
                        initial={{ opacity: 0, y: 15, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                        className="absolute right-[-140px] sm:right-[-80px] top-12 mt-2 w-[340px] sm:w-[385px] bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden z-50 text-left"
                      >
                        {/* Header */}
                        <div className="p-4 bg-gradient-to-r from-indigo-50 to-violet-50/50 border-b border-slate-100 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="p-0.5 px-2 bg-indigo-100 text-indigo-700 font-extrabold text-[10px] rounded-full">
                              校内学生认证
                            </span>
                            <h4 className="font-extrabold text-sm text-slate-800">校园私聊私信 ({chatThreads.filter(t => t.unread).length})</h4>
                          </div>
                          <button 
                            onClick={() => { setChatOpen(false); setActiveChatId(null); }}
                            className="text-slate-400 hover:text-slate-600 cursor-pointer p-1 rounded-full hover:bg-slate-100"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        {/* List / Inner Conversation */}
                        <div className="max-h-[350px] overflow-y-auto">
                          {activeChatId === null ? (
                            <div className="divide-y divide-slate-50">
                              {chatThreads.map(thread => (
                                <div 
                                  key={thread.id}
                                  onClick={() => {
                                    setActiveChatId(thread.id);
                                    // mark as read
                                    setChatThreads(prev => prev.map(t => t.id === thread.id ? { ...t, unread: false } : t));
                                  }}
                                  className="p-4 hover:bg-slate-50 cursor-pointer transition-colors flex items-start gap-3"
                                >
                                  <div className="relative flex-shrink-0">
                                    <img src={thread.avatar} alt={thread.sender} className="w-10 h-10 rounded-full object-cover border border-indigo-100" />
                                    {thread.unread && (
                                      <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-indigo-600 border border-white rounded-full animate-ping" />
                                    )}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between">
                                      <span className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                                        {thread.sender}
                                        <span className="text-[9px] font-bold bg-indigo-50 text-indigo-600 px-1.5 py-0.2 rounded">
                                          {thread.tag}
                                        </span>
                                      </span>
                                      <span className="text-[10px] text-slate-400 font-medium">{thread.messages[thread.messages.length - 1]?.time || '刚刚'}</span>
                                    </div>
                                    <div className="text-[11px] text-slate-400 truncate mt-0.5 font-bold">
                                      宝贝: <span className="text-slate-600">{thread.itemTitle}</span>
                                    </div>
                                    <p className="text-xs text-slate-600 truncate mt-1 leading-normal font-medium">
                                      {thread.messages[thread.messages.length - 1]?.text}
                                    </p>
                                  </div>
                                  <div className="flex-shrink-0 self-center pl-1">
                                    <ChevronRight className="w-4 h-4 text-slate-300" />
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            /* Sub Chat Room Panel */
                            <div className="flex flex-col h-[340px]">
                              {/* Sub Header */}
                              {(() => {
                                const activeThread = chatThreads.find(t => t.id === activeChatId);
                                if (!activeThread) return null;
                                return (
                                  <>
                                    <div className="bg-slate-50 p-2.5 px-4 flex items-center gap-2 border-b border-slate-100 text-[11px] font-bold">
                                      <button 
                                        onClick={() => setActiveChatId(null)}
                                        className="text-indigo-600 hover:text-indigo-800 transition-colors cursor-pointer flex items-center gap-0.5"
                                      >
                                        ← 返回
                                      </button>
                                      <span className="text-slate-300">|</span>
                                      <span className="truncate text-slate-500 font-bold">{activeThread.sender} • {activeThread.college}</span>
                                    </div>

                                    {/* Messages sequence */}
                                    <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50/50">
                                      {activeThread.messages.map((m, idx) => {
                                        const isMe = m.sender === "我";
                                        return (
                                          <div key={idx} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                                            <div className={`flex gap-2 max-w-[85%] ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                                              <img 
                                                src={isMe ? currentUser?.avatar : activeThread.avatar} 
                                                alt="avatar" 
                                                className="w-7 h-7 rounded-full object-cover border border-slate-100 flex-shrink-0"
                                              />
                                              <div>
                                                <div className={`p-2.5 px-3.5 rounded-2xl text-xs line-clamp-none whitespace-pre-wrap ${
                                                  isMe 
                                                    ? 'bg-gradient-to-tr from-emerald-500 to-teal-500 text-slate-900 font-extrabold rounded-tr-none' 
                                                    : 'bg-white border border-slate-100 text-slate-800 rounded-tl-none shadow-xs font-semibold'
                                                }`}>
                                                  {m.text}
                                                </div>
                                                <span className={`text-[9px] text-slate-400 mt-1 block font-bold ${isMe ? 'text-right' : 'text-left'}`}>
                                                  {m.time}
                                                </span>
                                              </div>
                                            </div>
                                          </div>
                                        );
                                      })}
                                    </div>

                                    {/* Input reply field */}
                                    <div className="p-3 border-t border-slate-100 bg-white flex items-center gap-1.5">
                                      <input
                                        type="text"
                                        placeholder={`回复 ${activeThread.sender}...`}
                                        value={chatMessageInput}
                                        onChange={(e) => setChatMessageInput(e.target.value)}
                                        onKeyDown={(e) => {
                                          if (e.key === 'Enter') handleSendReply(activeThread.id);
                                        }}
                                        className="flex-1 bg-slate-100/95 border-none outline-none focus:ring-1 focus:ring-indigo-400 rounded-full px-3.5 py-2 text-xs text-slate-705 placeholder-slate-400 font-bold"
                                      />
                                      <button 
                                        onClick={() => handleSendReply(activeThread.id)}
                                        className="p-2 bg-indigo-650 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full cursor-pointer active:scale-95 transition-all flex items-center justify-center flex-shrink-0"
                                      >
                                        <Send className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </>
                                );
                              })()}
                            </div>
                          )}
                        </div>

                        {/* Top Security Banner Footer */}
                        <div className="p-3 bg-indigo-50/40 border-t border-slate-150 border-slate-100 text-center flex items-center justify-center gap-1.5 text-[9px] text-indigo-750 font-extrabold">
                          <Check className="w-3.5 h-3.5 text-indigo-600" />
                          <span>官方盾牌：当面面交请务必处于校园开阔区，核对学生证信息</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Interactive Shopping Bag / Wants Popover */}
                <div className="relative">
                  <motion.button 
                    onClick={() => { setBagOpen(!bagOpen); setChatOpen(false); }}
                    whileHover={{ scale: 1.15, y: -2 }}
                    whileTap={{ scale: 0.92 }}
                    className="relative p-2 rounded-full hover:bg-slate-50 cursor-pointer transition-colors focus:outline-none"
                  >
                    <ShoppingBag className={`w-5.5 h-5.5 transition-colors ${bagOpen ? 'text-violet-600' : 'text-slate-500 hover:text-violet-600'}`} />
                    {bagItems.length > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 bg-[#8b5cf6] text-[10px] font-black text-white w-[18px] h-[18px] rounded-full flex items-center justify-center border-2 border-white shadow-sm leading-none animate-bounce">
                        {bagItems.length}
                      </span>
                    )}
                  </motion.button>

                  <AnimatePresence>
                    {bagOpen && (
                      <motion.div 
                        initial={{ opacity: 0, y: 15, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                        className="absolute right-[-90px] sm:right-[-40px] top-12 mt-2 w-[340px] sm:w-[385px] bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden z-50 text-left"
                      >
                        {/* Header */}
                        <div className="p-4 bg-gradient-to-r from-violet-50 to-indigo-50/50 border-b border-slate-100 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="p-0.5 px-2 bg-violet-100 text-violet-700 font-extrabold text-[10px] rounded-full">
                              私享自提车
                            </span>
                            <h4 className="font-extrabold text-sm text-slate-800">想要交易清单 ({bagItems.length})</h4>
                          </div>
                          <button 
                            onClick={() => { setBagOpen(false); setSuccessReceipt(null); }}
                            className="text-slate-400 hover:text-slate-600 cursor-pointer p-1 rounded-full hover:bg-slate-100"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Booking Code or List */}
                        {successReceipt ? (
                          <div className="p-6 text-center flex flex-col items-center justify-center bg-slate-50">
                            <motion.div 
                              initial={{ scale: 0.5 }}
                              animate={{ scale: 1 }}
                              className="w-12 h-12 bg-emerald-500 text-slate-900 rounded-full flex items-center justify-center mb-3 shadow-md"
                            >
                              <Check className="w-6 h-6 stroke-[3.5]" />
                            </motion.div>
                            <h5 className="font-black text-slate-800 text-sm">校园线下自提预约成功！</h5>
                            <p className="text-[11px] text-slate-400 mt-1 leading-tight font-medium px-4">
                              已通知学长学姐进行私聊。建议主动在上方私信箱和卖家预约碰头时间。
                            </p>

                            <div className="my-4 p-4 bg-emerald-50 border border-emerald-100 rounded-2xl w-full text-center">
                              <span className="text-[9px] text-emerald-700 font-black tracking-widest block uppercase">
                                线下安全核销凭证码
                              </span>
                              <span className="text-xl font-black text-emerald-800 font-mono tracking-wider block mt-1 select-all">
                                {successReceipt}
                              </span>
                              <span className="text-[9px] text-emerald-600 mt-2 block font-extrabold">
                                🛡️ 见面核对学生卡一致后再扫码付款，保障双方权益
                              </span>
                            </div>

                            <button 
                              onClick={() => { setSuccessReceipt(null); setBagOpen(false); }}
                              className="w-full py-2 bg-slate-900 text-white font-extrabold text-xs rounded-xl hover:bg-slate-800 cursor-pointer active:scale-95 transition-all text-center block"
                            >
                              关闭单据
                            </button>
                          </div>
                        ) : (
                          <>
                            {/* Products checklist */}
                            <div className="max-h-[280px] overflow-y-auto divide-y divide-slate-50">
                              {bagItems.length === 0 ? (
                                <div className="p-10 text-center flex flex-col items-center justify-center">
                                  <div className="text-4xl mb-2">📥</div>
                                  <h5 className="font-extrabold text-slate-700 text-xs">自提车空挂中...</h5>
                                  <p className="text-[10px] text-slate-400 mt-1">在喜欢的商品卡片上点击，即可加入预约</p>
                                </div>
                              ) : (
                                bagItems.map(item => (
                                  <div key={item.id} className="p-4 flex gap-3 hover:bg-slate-50/40 transition-all">
                                    <img src={item.image} alt={item.title} className="w-12 h-12 rounded-xl object-cover border border-slate-100 flex-shrink-0" />
                                    <div className="flex-1 min-w-0">
                                      <h5 className="font-extrabold text-xs text-slate-800 truncate leading-snug">{item.title}</h5>
                                      <div className="flex items-center gap-1.5 mt-0.5 text-[10px] text-slate-400 font-medium">
                                        <span>卖家: {item.sellerName}</span>
                                        <span className="text-slate-200">|</span>
                                        <span className="truncate">{item.sellerCollege}</span>
                                      </div>
                                      <div className="flex items-center justify-between mt-2">
                                        <span className="text-xs font-black text-rose-500 font-mono">¥ {item.price}</span>
                                        <button 
                                          onClick={(e) => handleRemoveBagItem(item.id, e)}
                                          className="text-slate-400 hover:text-rose-500 p-1 px-1.5 rounded-md hover:bg-rose-50 cursor-pointer transition-all flex items-center gap-1"
                                          title="移除此项"
                                        >
                                          <Trash2 className="w-3.5 h-3.5" />
                                          <span className="text-[9px] font-black">移除</span>
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                ))
                              )}
                            </div>

                            {/* Book action panel */}
                            {bagItems.length > 0 && (
                              <div className="p-4 bg-slate-50 border-t border-slate-100 flex flex-col gap-2.5">
                                <div className="flex items-center justify-between text-xs text-slate-700 font-black">
                                  <span>订量合计金</span>
                                  <span className="text-base font-black text-rose-500 font-mono">
                                    ¥ {bagItems.reduce((acc, curr) => acc + curr.price, 0)}
                                  </span>
                                </div>

                                <button 
                                  onClick={handleBookAllItems}
                                  className="w-full py-2.5 bg-gradient-to-tr from-amber-400 to-emerald-500 text-slate-900 font-black text-xs rounded-xl shadow-md tracking-wider hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-1.5"
                                >
                                  <MapPin className="w-3.5 h-3.5" />
                                  <span>生成校内安全面交单及凭证号</span>
                                </button>
                              </div>
                            )}
                          </>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Vertical Divider */}
                <div className="h-6 w-[1px] bg-slate-200" />
                
                {/* User avatar with dual-color thick border frame / ring */}
                <div className="flex items-center gap-2 group cursor-pointer relative pl-0.5">
                  <motion.div 
                    whileHover={{ scale: 1.05, transition: { type: 'spring', stiffness: 400, damping: 14 } }}
                    className="w-10 h-10 rounded-full ring-2 ring-indigo-100 ring-offset-1 p-[1px] transition-all group-hover:ring-indigo-400 group-hover:scale-102"
                  >
                    <img
                      src={currentUser?.avatar}
                      alt={currentUser?.name}
                      className="w-full h-full rounded-full object-cover bg-slate-200"
                    />
                  </motion.div>
                  <div className="hidden lg:flex flex-col text-left">
                    <span className="text-xs font-bold text-slate-700 leading-3">{currentUser?.name}</span>
                    <span className="text-[10px] text-slate-400 font-medium mt-0.5">{currentUser?.college}</span>
                  </div>

                  {/* Quick logout trigger hover style or similar */}
                  <div className="absolute right-0 top-11 bg-white/90 backdrop-blur-md border border-slate-100 rounded-xl shadow-lg p-2 hidden group-hover:block w-32 animate-in fade-in slide-in-from-top-1 duration-200">
                    <button 
                      onClick={onLoginToggle}
                      className="w-full text-center px-2 py-1.5 text-xs text-rose-500 hover:bg-rose-50 rounded-lg font-medium"
                    >
                      退出登录
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onLoginToggle}
                  className="px-4 py-2 text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors"
                >
                  登录
                </button>
                <button
                  type="button"
                  onClick={onLoginToggle}
                  className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm rounded-full active:scale-95 transition-all"
                >
                  注册
                </button>
              </div>
            )}
          </div>

          {/* Compact Hamburger for Mobile */}
          <div className="flex lg:hidden items-center gap-1.5">
            <button
              onClick={onPublishClick}
              className="p-2 bg-gradient-to-tr from-indigo-600 to-violet-500 text-white rounded-full shadow-md shadow-indigo-100"
              title="发布商品"
            >
              <PlusCircle className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 hover:text-indigo-600 hover:bg-white/60 rounded-full transition-all"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-slate-100 bg-white/90 backdrop-blur-lg overflow-hidden py-4 px-4"
          >
            {/* Mobile Search */}
            <form onSubmit={handleSearchSubmit} className="mb-4">
              <div className="relative">
                <input
                  type="text"
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  placeholder="搜索你想要的学长好物..."
                  className="w-full pl-10 pr-4 py-2 bg-slate-100/80 border-none focus:ring-2 focus:ring-indigo-400 rounded-full text-xs text-slate-700 outline-none"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              </div>
            </form>

            <div className="flex flex-col gap-1">
              <button
                onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }}
                className={`w-full text-left px-4 py-2.5 rounded-xl font-bold text-[14px] ${
                  currentView === 'home' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-white/50'
                }`}
              >
                🏠 首页校园推荐
              </button>
              <button
                onClick={() => { onNavigate('products'); setMobileMenuOpen(false); }}
                className={`w-full text-left px-4 py-2.5 rounded-xl font-bold text-[14px] ${
                  currentView === 'products' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-white/50'
                }`}
              >
                🛍️ 闲置好物广场
              </button>
              <button
                onClick={() => { onNavigate('docs'); setMobileMenuOpen(false); }}
                className={`w-full text-left px-4 py-2.5 rounded-xl font-bold text-[14px] text-indigo-650 bg-indigo-50/50 flex items-center justify-between ${
                  currentView === 'docs' ? 'bg-indigo-50 text-indigo-600 font-bold' : 'text-slate-600'
                }`}
              >
                <span>💡 UI 优选方案 (Vue版拷贝库)</span>
                <span className="w-2 h-2 rounded-full bg-indigo-600 animate-ping" />
              </button>
            </div>

            <div className="border-t border-slate-100 mt-4 pt-4 flex items-center justify-between">
              {isLoggedIn ? (
                <div className="flex items-center gap-3 w-full">
                  <div className="w-10 h-10 rounded-full border border-indigo-200 p-0.5">
                    <img
                      src={currentUser?.avatar}
                      alt={currentUser?.name}
                      className="w-full h-full rounded-full object-cover bg-slate-150"
                    />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-800">{currentUser?.name}</div>
                    <div className="text-[10px] text-slate-400 font-medium">{currentUser?.college}</div>
                  </div>
                  <button 
                    onClick={() => { onLoginToggle(); setMobileMenuOpen(false); }}
                    className="ml-auto text-xs text-rose-500 font-bold px-2 py-1 rounded hover:bg-rose-50"
                  >
                    登出
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => { onLoginToggle(); setMobileMenuOpen(false); }}
                  className="w-full py-2 bg-gradient-to-tr from-indigo-600 to-violet-500 text-white font-bold rounded-full text-center text-xs shadow-md"
                >
                  立即登录学生号
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
