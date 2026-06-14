import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, MapPin, Eye, MessageSquare, ShieldCheck, ShoppingCart, Send, Heart, ArrowLeft, Star } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
}

export default function ProductDetail({ product, onBack }: ProductDetailProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [chatMessage, setChatMessage] = useState('');
  const [chatLog, setChatLog] = useState<{ sender: 'user' | 'seller'; text: string; time: string }[]>([
    { sender: 'seller', text: '你好师弟/师妹！这宝贝成色很好，打算期末面交自提。你有什么问题吗？', time: '10:14' }
  ]);
  const [isFavorite, setIsFavorite] = useState(false);

  const images = (() => {
    try {
      return JSON.parse(product.images);
    } catch {
      return ['https://picsum.photos/600/600?random=1'];
    }
  })();

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    // Append user msg
    const userMsg = { sender: 'user' as const, text: chatMessage, time: '刚刚' };
    setChatLog(prev => [...prev, userMsg]);
    setChatMessage('');

    // Append mock automatic seller answer inside campus market rules
    setTimeout(() => {
      const sellerMsg = {
        sender: 'seller' as const,
        text: '收到！如果你确定对这个宝贝感兴趣，我们中午在【第二教学楼后侧】或者【生活公寓食堂二楼】见面看看成色可以吗？校内支持微信/支付宝面交。',
        time: '刚刚'
      };
      setChatLog(prev => [...prev, sellerMsg]);
    }, 1200);
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* Back button */}
      <div>
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm hover:bg-white/80 border border-white/80 rounded-full text-xs font-bold text-slate-700 shadow-sm transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-emerald-500" />
          <span>返回闲置广场</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left side column: Image Carousel Viewer */}
        <div className="lg:col-span-7 bg-white/50 backdrop-blur-sm p-5 rounded-3xl border border-white/60 shadow-sm space-y-4">
          <div className="h-[280px] sm:h-[420px] rounded-2xl overflow-hidden bg-slate-50 relative">
            <img
              src={images[activeImage]}
              alt={product.title}
              className="w-full h-full object-cover transition-transform duration-500"
            />
            {/* Condition badge */}
            <span className="absolute top-4 left-4 px-3.5 py-1 bg-white/95 backdrop-blur-md text-amber-600 border border-amber-100 text-[11px] font-bold rounded-xl tracking-wide shadow-sm">
              {product.condition}
            </span>
          </div>

          {/* Miniature gallery row */}
          {images.length > 1 && (
            <div className="flex gap-2.5">
              {images.map((img: string, idx: number) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`w-20 h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    idx === activeImage ? 'border-amber-400 scale-102 ring-4 ring-amber-400/10' : 'border-transparent opacity-80'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Full description */}
          <div className="pt-4 border-t border-slate-100 text-left space-y-4">
            <h3 className="text-sm font-black text-slate-800 border-l-4 border-emerald-500 pl-3.5">
              宝贝闲置理由及成色说明
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-wrap font-medium">
              {product.description}
            </p>
          </div>

          {/* Safety pledges container */}
          <div className="p-4 bg-emerald-50/40 rounded-2xl border border-emerald-100/30 flex items-start gap-3 mt-6">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="text-xs text-emerald-800 leading-relaxed text-left">
              <h5 className="font-bold">校区安全面交提醒</h5>
              <p className="text-emerald-700/90 mt-0.5 font-medium leading-relaxed">
                此宝贝由认证学生发布并进行担保。我们在校内极力推荐选择<strong>宿舍楼下</strong>、<strong>食堂门口</strong>或<strong>图书馆服务台</strong>等备有监控或人流较强的极安全场所面交。交易前支持当面拆装验视，核对品相无误再行付款！
              </p>
            </div>
          </div>
        </div>

        {/* Right side column: Seller profile + Real-time Interactive Chat Panel */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Main pricing & title card */}
          <div className="bg-white/50 backdrop-blur-sm p-6 rounded-3xl border border-white/60 shadow-sm space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h1 className="text-lg sm:text-xl font-black text-slate-800 leading-snug">
                {product.title}
              </h1>
              <button 
                onClick={() => setIsFavorite(!isFavorite)}
                className={`p-2 rounded-full border transition-colors cursor-pointer ${
                  isFavorite 
                    ? 'bg-rose-50 border-rose-100 text-rose-500 fill-rose-100' 
                    : 'bg-white border-slate-150 text-slate-400 hover:text-rose-500'
                }`}
              >
                <Heart className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-baseline gap-1.5 pt-2 border-t border-slate-100">
              <span className="text-xs text-red-500 font-mono font-black animate-pulse">¥</span>
              <span className="text-3xl font-mono text-red-500 font-black tracking-tight">{product.price}</span>
              {product.originalPrice && (
                <span className="text-xs text-slate-400 line-through font-mono ml-2">
                  原价 ¥{product.originalPrice}
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 text-[11px] text-slate-500 pt-1.5 font-bold">
              <div className="flex items-center gap-1">
                <MapPin className="text-emerald-500 w-3.5 h-3.5" />
                <span className="line-clamp-1">{product.location}</span>
              </div>
              <div className="flex items-center gap-1 justify-end">
                <Eye className="w-3.5 h-3.5 text-slate-400" />
                <span>{product.viewCount + 12} 次浏览</span>
              </div>
            </div>
          </div>

          {/* Seller detailed tag */}
          <div className="bg-white/50 backdrop-blur-sm p-6 rounded-3xl border border-white/60 shadow-sm text-left">
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">卖家学生人卡</h4>
            
            <div className="flex items-center gap-3">
              <img
                src={product.seller.avatar}
                alt={product.seller.name}
                className="w-12 h-12 rounded-full object-cover border-2 border-emerald-100 shadow-sm"
              />
              <div className="space-y-0.5 flex-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="font-extrabold text-sm text-slate-800">{product.seller.name}</span>
                  {product.seller.verified && (
                    <span className="text-[9px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 uppercase tracking-wide">
                      学生认证通过
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 font-bold">学院: {product.seller.college}</p>
              </div>
            </div>

            <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap gap-2.5">
              <span className="px-3 py-1 bg-emerald-50/70 text-emerald-700 border border-emerald-100 rounded-lg text-[10px] font-extrabold">
                🎓 {product.seller.tag || '已认证实名学生'}
              </span>
              <span className="px-3 py-1 bg-emerald-50/70 text-emerald-700 border border-emerald-100 rounded-lg text-[10px] font-extrabold animate-pulse">
                ⚡ 回复率超 99%
              </span>
            </div>
          </div>

          {/* Real-time Simulated chat dialog */}
          <div className="bg-white/50 backdrop-blur-sm p-5 rounded-3xl border border-white/60 shadow-sm text-left flex flex-col h-[280px] sm:h-[320px] justify-between relative">
            <div className="border-b border-slate-100 pb-3 mb-3 flex items-center justify-between">
              <span className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-emerald-500 fill-emerald-50/60" />
                <span>与卖家校内在线畅聊</span>
              </span>
              <span className="w-2.5 h-2.5 bg-emerald-600 border border-white rounded-full animate-pulse" title="目前在线" />
            </div>

            {/* Chat list */}
            <div className="flex-1 overflow-y-auto space-y-3.5 pr-1.5 scrollbar-thin">
              {chatLog.map((chat, idx) => {
                const isSeller = chat.sender === 'seller';
                return (
                  <div key={idx} className={`flex items-start gap-2.5 ${isSeller ? 'text-left' : 'flex-row-reverse text-right'}`}>
                    <img
                      src={isSeller ? product.seller.avatar : 'https://picsum.photos/100/100?random=avatar_guest'}
                      alt=""
                      className="w-7 h-7 rounded-full object-cover shrink-0 ring-1 ring-slate-100"
                    />
                    <div className="space-y-0.5 max-w-[75%]">
                      <div className={`p-3 rounded-2xl text-[11px] sm:text-xs font-bold leading-relaxed shadow-xs ${
                        isSeller 
                          ? 'bg-slate-100 text-slate-800 rounded-tl-none' 
                          : 'bg-gradient-to-tr from-amber-400 to-emerald-500 text-slate-900 rounded-tr-none'
                      }`}>
                        {chat.text}
                      </div>
                      <p className="text-[9px] text-slate-400 px-1 font-bold">{chat.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Form messaging */}
            <form onSubmit={handleSendMessage} className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-2">
              <input
                type="text"
                placeholder="发送给师兄师姐，询问闲置宝贝情况..."
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                className="flex-1 bg-white border border-slate-100/80 py-2 px-3.5 text-xs text-slate-700 placeholder-slate-400 rounded-xl outline-none focus:border-emerald-400 transition-all font-bold"
              />
              <button
                type="submit"
                className="p-2.5 bg-gradient-to-tr from-amber-400 to-emerald-500 text-slate-900 rounded-xl active:scale-90 hover:brightness-105 transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

          </div>

        </div>

      </div>

    </div>
  );
}
