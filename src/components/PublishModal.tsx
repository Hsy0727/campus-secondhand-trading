import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, X, ShieldCheck, HelpCircle, Check, MapPin, Tag } from 'lucide-react';
import { mockCategories } from '../mockData';

interface PublishModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPublishSuccess: (newProduct: any) => void;
}

export default function PublishModal({ isOpen, onClose, onPublishSuccess }: PublishModalProps) {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [price, setPrice] = useState('');
  const [origPrice, setOrigPrice] = useState('');
  const [category, setCategory] = useState(1);
  const [condition, setCondition] = useState('95新');
  const [location, setLocation] = useState('松江校区三期宿舍五号楼');
  
  // Simulated file uploaded list
  const [uploadedFiles, setUploadedFiles] = useState<{ id: string; url: string; name: string }[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const mockFileNames = ['photo_1.png', 'photo_2.png', 'photo_item.jpg'];
    const mockImgUrls = [
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=400',
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=400',
      'https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=400',
    ];
    
    const randomIdx = Math.floor(Math.random() * mockImgUrls.length);
    const newFile = {
      id: Math.random().toString(),
      url: mockImgUrls[randomIdx],
      name: mockFileNames[randomIdx]
    };

    setUploadedFiles(prev => [...prev, newFile]);
  };

  const triggerUploadClick = () => {
    const mockFileNames = ['item_pic_front.png', 'item_pic_label.png', 'item_photo.jpg'];
    const mockImgUrls = [
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=400',
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=400',
      'https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=400',
    ];
    
    const randomIdx = Math.floor(Math.random() * mockImgUrls.length);
    const newFile = {
      id: Math.random().toString(),
      url: mockImgUrls[randomIdx],
      name: mockFileNames[randomIdx]
    };

    setUploadedFiles(prev => [...prev, newFile]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !desc.trim() || !price) return;

    setLoading(true);

    // Simulate server side publishing
    setTimeout(() => {
      const img = uploadedFiles[0]?.url || 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=400';
      const newProductObj = {
        id: Math.floor(Math.random() * 1000) + 200,
        title,
        description: desc,
        price: parseFloat(price),
        originalPrice: origPrice ? parseFloat(origPrice) : undefined,
        images: JSON.stringify([img]),
        location,
        createdAt: new Date().toISOString(),
        viewCount: 1,
        categoryId: category,
        seller: {
          name: '刘同学 (我)',
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150',
          college: '国际商学院 24级',
          tag: '新生自出',
          verified: true
        },
        condition,
        isUrgent: false,
        freeShipping: true,
        wantsCount: 0
      };

      setLoading(false);
      setSuccess(true);

      setTimeout(() => {
        onPublishSuccess(newProductObj);
        onClose();
        // Reset local states
        setTitle('');
        setDesc('');
        setPrice('');
        setOrigPrice('');
        setUploadedFiles([]);
        setSuccess(false);
      }, 1000);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Dark frosted overlay */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-all" 
      />

      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 15 }}
        className="bg-white/95 backdrop-blur-md rounded-[32px] w-full max-w-2xl overflow-hidden shadow-2xl relative z-10 border border-slate-100 flex flex-col max-h-[90vh]"
      >
        
        {/* Header container */}
        <div className="p-6 border-b border-rose-50/10 flex items-center justify-between bg-gradient-to-tr from-amber-400 via-yellow-350 to-emerald-400 text-slate-900">
          <div className="text-left">
            <h3 className="text-base font-black flex items-center gap-2">
              <span className="text-xl">🎒</span> 快速发布我的校园闲置物
            </h3>
            <p className="text-[11px] text-slate-800 mt-0.5 font-bold opacity-85">学信网在校生发布，实名社区保障，100%校内面交</p>
          </div>
          <button 
            type="button"
            onClick={onClose}
            className="p-2 text-slate-800 hover:bg-white/20 rounded-full hover:scale-105 transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {success ? (
          <div className="p-16 flex flex-col items-center justify-center text-center space-y-4 bg-white">
            <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 shadow-md">
              <Check className="w-8 h-8 font-black" />
            </div>
            <h4 className="text-lg font-bold text-slate-850">宝贝成功上架！</h4>
            <p className="text-xs text-slate-400 max-w-sm font-medium">
              你的物品已经成功发布到【小黄闲派】市集！同校师兄师姐马上就能在广场分类里发现它啦。
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="overflow-y-auto flex-1 p-6 space-y-5 text-left bg-slate-50/50">
            
            {/* Title field */}
            <div className="space-y-1.5">
              <label className="text-xs font-black text-slate-500 block mb-1">宝贝标题</label>
              <input
                required
                type="text"
                placeholder="例: iPad Pro 11寸 / 六级词汇绿皮书 (写明版本/配置更容易卖出)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full text-xs font-bold px-4 py-2.5 bg-white border border-slate-100 hover:border-slate-200 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 rounded-xl outline-none transition-all text-slate-800"
              />
            </div>

            {/* Description row */}
            <div className="space-y-1.5">
              <label className="text-xs font-black text-slate-500 block mb-1">宝贝详细描述 (购买渠道、配件成色、瑕疵情况)</label>
              <textarea
                required
                rows={3}
                placeholder="跟大家说点什么：比如入手时间、毕业离校急出、成色有无划痕、可以约在哪里或几号宿舍楼下面交..."
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                className="w-full text-xs font-bold p-4 bg-white border border-slate-100 hover:border-slate-200 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 rounded-xl outline-none transition-all resize-none leading-relaxed text-slate-800"
              />
            </div>

            {/* Price section & category row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              <div className="space-y-1">
                <label className="text-xs font-black text-slate-500 block mb-1">转手售价 (¥)</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 font-mono">¥</span>
                  <input
                    required
                    type="number"
                    placeholder="多少出手"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full text-xs font-bold pl-7 pr-2 py-2.5 bg-white border border-slate-100 hover:border-slate-200 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 rounded-xl outline-none transition-all font-mono text-slate-850"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-black text-slate-500 block mb-1">入手原价 (¥)</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 font-mono">¥</span>
                  <input
                    type="number"
                    placeholder="原购入价"
                    value={origPrice}
                    onChange={(e) => setOrigPrice(e.target.value)}
                    className="w-full text-xs font-bold pl-7 pr-2 py-2.5 bg-white border border-slate-100 hover:border-slate-200 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 rounded-xl outline-none transition-all font-mono text-slate-850"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-black text-slate-500 block mb-1">宝贝成色</label>
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                  className="w-full text-xs font-bold px-3 py-2.5 bg-white border border-slate-100 hover:border-slate-200 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 rounded-xl outline-none transition-all h-[42px] cursor-pointer text-slate-800"
                >
                  <option value="全新">全新 (包装未拆封)</option>
                  <option value="99新">99新 (仅拆进试用无瑕)</option>
                  <option value="95新">95新 (轻微磨损良好)</option>
                  <option value="90新">90新 (正常使用折损)</option>
                  <option value="85新">85新 (瑕疵多低价出)</option>
                </select>
              </div>

              <div className="space-y-1 col-span-1">
                <label className="text-xs font-black text-slate-500 block mb-1">市集分区</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(parseInt(e.target.value))}
                  className="w-full text-xs font-bold px-3 py-2.5 bg-white border border-slate-100 hover:border-slate-200 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 rounded-xl outline-none transition-all h-[42px] cursor-pointer text-slate-800"
                >
                  {mockCategories.map(cat => (
                    <option key={cat.id} value={cat.id}>
                      {cat.icon} {cat.name}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            {/* Location row */}
            <div className="space-y-1.5">
              <label className="text-xs font-black text-slate-500 block mb-1 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                <span>校内约见地 (如：西区食堂、2号宿管门口、操场大门)</span>
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full text-xs font-bold px-4 py-2.5 bg-white border border-slate-100 hover:border-slate-200 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 rounded-xl outline-none transition-all text-slate-800"
              />
            </div>

            {/* Drag & Drop File Mock uploader */}
            <div className="space-y-1.5">
              <label className="text-xs font-black text-slate-500 block mb-1">实物大图上传 (点击或拖拽上传)</label>
              
              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={triggerUploadClick}
                className={`border-2 border-dashed rounded-3xl p-6 text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-2 ${
                  isDragging 
                    ? 'border-emerald-500 bg-emerald-50/20' 
                    : 'border-slate-200 bg-white hover:border-emerald-400'
                }`}
              >
                <div className="p-2.5 bg-amber-50 rounded-2xl border border-amber-100 text-amber-500">
                  <Upload className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-800">
                    拖入多角度宝贝照片，或点击直接模拟注入实物照片
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1 leading-normal font-medium">
                    清晰真实的宝贝照片在校内可以提升双倍意向咨询率
                  </p>
                </div>
              </div>

              {/* Uploaded files listing */}
              {uploadedFiles.length > 0 && (
                <div className="flex flex-wrap gap-2.5 pt-3">
                  {uploadedFiles.map((file) => (
                    <div key={file.id} className="relative w-18 h-18 rounded-xl overflow-hidden border border-slate-100 shadow-xs">
                      <img src={file.url} alt="" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setUploadedFiles(prev => prev.filter(f => f.id !== file.id));
                        }}
                        className="absolute top-1 right-1 p-0.5 bg-slate-900/85 hover:bg-slate-900 text-white rounded-full transition-colors cursor-pointer"
                      >
                        <X className="w-2.5 h-2.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Student terms */}
            <div className="p-4 bg-emerald-50/40 border border-emerald-100/30 rounded-2xl flex gap-3 text-xs leading-normal">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <p className="text-[11px] text-emerald-800 font-semibold leading-relaxed">
                社区自律守则：本人在此保证所发布的宝贝来源合法、描述属实、原装无替换，绝无校园禁售品，并接受同校学长学姐及管理员的真实质询及实名校内反馈。
              </p>
            </div>

            {/* Form footer actions */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3.5">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-xs font-bold text-slate-500 hover:bg-slate-100 rounded-xl transition-all cursor-pointer"
              >
                取消
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2.5 bg-gradient-to-tr from-amber-400 to-emerald-555 to-emerald-500 hover:brightness-105 text-slate-900 font-extrabold text-xs rounded-full shadow-md active:scale-95 transition-all disabled:opacity-40 select-none cursor-pointer"
              >
                {loading ? '正在计算哈希上架中...' : '提交物品至市集 ✨'}
              </button>
            </div>

          </form>
        )}

      </motion.div>
    </div>
  );
}
