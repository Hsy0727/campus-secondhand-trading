import { Heart, ShieldCheck, RefreshCw, GraduationCap } from 'lucide-react';

export default function Footer() {
  const pledges = [
    {
      icon: <GraduationCap className="w-8 h-8 text-indigo-500" />,
      title: '在校学生实名',
      desc: '支持通过学信网或校园邮箱认证，交易对象真实可信'
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-violet-500" />,
      title: '校内面交保障',
      desc: '推荐食堂、图书馆等公共区域线上面对面验机，安全无骗局'
    },
    {
      icon: <RefreshCw className="w-8 h-8 text-pink-500" />,
      title: '绿色流转环保',
      desc: '低碳环保理念，让无用的闲置在师弟师妹手中发挥二次价值'
    }
  ];

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-900 mt-20 relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-0 left-1/4 -translate-y-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 translate-y-1/2 w-96 h-96 bg-violet-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Playful pledges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-slate-900">
          {pledges.map((pledge, i) => (
            <div 
              key={i}
              className="flex items-start gap-4 p-5 bg-slate-900/40 rounded-2xl border border-slate-900/40 hover:border-slate-800 transition-all duration-350 hover:translate-y-[-2px]"
            >
              <div className="p-3 bg-slate-900 rounded-xl">
                {pledge.icon}
              </div>
              <div className="text-left">
                <h4 className="text-sm font-bold text-white tracking-wide">{pledge.title}</h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">{pledge.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-12 text-left text-xs text-slate-400 leading-relaxed">
          
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🎒</span>
              <span className="text-base font-bold text-white tracking-wider bg-gradient-to-r from-indigo-400 to-violet-500 bg-clip-text text-transparent">
                小黄闲派
              </span>
            </div>
            <p>
              这里是属于高校学子自己的、绿色低碳的闲置物品社区。无论是高分笔记，还是极客外设，或是课余代步，在这里都能遇上对的人。
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-4">热门分区</h4>
            <div className="grid grid-cols-2 gap-2">
              <a href="#" className="hover:text-indigo-400 transition-colors">📱 苹果专区</a>
              <a href="#" className="hover:text-indigo-400 transition-colors">💻 极客键盘</a>
              <a href="#" className="hover:text-indigo-400 transition-colors">📚 考研特训</a>
              <a href="#" className="hover:text-indigo-400 transition-colors">🛵 代步电摩托</a>
              <a href="#" className="hover:text-indigo-400 transition-colors">💄 彩妆试色</a>
              <a href="#" className="hover:text-indigo-400 transition-colors">🎮 Switch大乱斗</a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-4">校内指引</h4>
            <ul className="flex flex-col gap-2.5">
              <li>📍 <span className="text-slate-300">松江校区：</span>三期公寓楼下、食堂二楼西侧</li>
              <li>📍 <span className="text-slate-300">燕园校区：</span>南区大食堂门口、第二教学楼后侧</li>
              <li>🛒 <span className="text-slate-300">支持面交：</span>请尽量选择校内监控盲区外的公共场合</li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold text-white">下载移动端</h4>
            <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl flex items-center gap-3">
              <div className="w-14 h-14 bg-white/10 text-white rounded-lg flex items-center justify-center font-bold text-sm border border-white/10">
                QR
              </div>
              <div>
                <p className="font-bold text-white text-xs">微信小程序版</p>
                <p className="text-[10px] text-slate-500 mt-0.5">扫码在手机上快速聊天、发布</p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright in clean alignment */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 小黄闲派. Powered by React & Tailwind. Redesigned with love.</p>
          <div className="flex items-center gap-1">
            <span>Made with </span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" />
            <span> for beautiful campus lives.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
