import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldCheck, Mail, Lock, Phone, User, GraduationCap, CheckCircle2, Sparkles, LogIn, UserPlus } from 'lucide-react';
import { User as UserType } from '../types';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: UserType) => void;
}

export default function LoginModal({ isOpen, onClose, onLoginSuccess }: LoginModalProps) {
  const [isLoginView, setIsLoginView] = useState(true);
  const [loginMethod, setLoginMethod] = useState<'password' | 'code'>('password');
  
  // Basic input states
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [smsCode, setSmsCode] = useState('');
  
  // Register fields
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regCollege, setRegCollege] = useState('创意设计学院');
  const [regGrade, setRegGrade] = useState('大三');
  const [isIdVerified, setIsIdVerified] = useState(true);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const colleges = [
    '创意设计学院',
    '信息工程学院',
    '软件学院',
    '商学院',
    '外国语学院',
    '建筑与城市规划学院',
    '商学院',
    '法学院'
  ];

  const grades = ['大一', '大二', '大三', '大四', '研一', '研二', '研三', '博士班'];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    // Simulate login loading delay
    setTimeout(() => {
      setLoading(false);
      // Mock validation
      if (loginMethod === 'password') {
        if (!username) {
          setErrorMsg('请输入手机号或学信网邮箱 🎒');
          return;
        }
        if (password.length < 6) {
          setErrorMsg('密码长度不能少于6位哦 🔐');
          return;
        }
      } else {
        if (!phone) {
          setErrorMsg('请输入手机号');
          return;
        }
        if (smsCode !== '1234' && smsCode.length !== 4) {
          setErrorMsg('验证码请输入 1234（测试专用） 🧪');
          return;
        }
      }

      // Success
      const loggedUser: UserType = {
        name: username.split('@')[0] || '小黄老铁',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150',
        college: `${colleges[Math.floor(Math.random() * colleges.length)]} ${grades[Math.floor(Math.random() * grades.length)]}`,
        studentIdVerified: true
      };

      setSuccessMsg('登录成功！欢迎回到小黄闲派 🎉');
      setTimeout(() => {
        onLoginSuccess(loggedUser);
        onClose();
        setSuccessMsg('');
      }, 1000);
    }, 800);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    setTimeout(() => {
      setLoading(false);
      if (!regName.trim()) {
        setErrorMsg('请设置一个炫酷的在校昵称 ✨');
        return;
      }
      if (!regPhone || regPhone.length < 11) {
        setErrorMsg('请输入正确的11位大陆手机号 📱');
        return;
      }
      if (regPassword.length < 6) {
        setErrorMsg('密码安全第一，请至少设置6位 🔒');
        return;
      }

      // Pre-fill user with high credential simulation
      const newUser: UserType = {
        name: regName,
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150',
        college: `${regCollege} ${regGrade}`,
        studentIdVerified: isIdVerified
      };

      setSuccessMsg('校园实名注册成功！秒入市集 ✨');
      setTimeout(() => {
        onLoginSuccess(newUser);
        onClose();
        setSuccessMsg('');
      }, 1200);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
      {/* Overlay backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
      />

      {/* Main Container Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ type: 'spring', damping: 25, stiffness: 350 }}
        className="relative w-full max-w-md bg-white border border-slate-100 rounded-3xl shadow-2xl overflow-hidden z-10"
      >
        {/* Upper visual header */}
        <div className="bg-gradient-to-tr from-amber-400 via-yellow-350 to-emerald-400 p-6 text-slate-900 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 text-slate-800 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-3 mt-2">
            <div className="w-10 h-10 rounded-xl bg-white/80 backdrop-blur p-1 shrink-0 shadow-sm flex items-center justify-center">
              <img 
                src="/src/assets/images/app_logo_1781454475967.jpg" 
                alt="小黄闲派" 
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            <div>
              <h2 className="text-base font-black tracking-wide">欢迎加入「小黄闲派」</h2>
              <p className="text-[10px] text-slate-700 font-bold opacity-80 mt-0.5">
                高校在校师生实名自制闲置交易流转乐园
              </p>
            </div>
          </div>
        </div>

        {/* Form Body wrapper */}
        <div className="p-6">
          {/* Header tabs toggle for Login / Register */}
          <div className="flex bg-slate-100 p-1 rounded-xl mb-6">
            <button
              onClick={() => { setIsLoginView(true); setErrorMsg(''); }}
              className={`flex-1 py-2 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                isLoginView ? 'bg-white text-emerald-600 shadow-xs' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>登录账户</span>
            </button>
            <button
              onClick={() => { setIsLoginView(false); setErrorMsg(''); }}
              className={`flex-1 py-2 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                !isLoginView ? 'bg-white text-emerald-600 shadow-xs' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>在校注册</span>
            </button>
          </div>

          <AnimatePresence mode="wait">
            {successMsg ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-10 text-center space-y-3"
              >
                <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 animate-bounce">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-sm font-bold text-slate-800">{successMsg}</h3>
                <p className="text-[11px] text-slate-400">正在为你调配专属学长货架...</p>
              </motion.div>
            ) : isLoginView ? (
              /* LOGIN VIEW */
              <motion.form
                key="login-form"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                onSubmit={handleLogin}
                className="space-y-4"
              >
                {/* Mode toggle */}
                <div className="flex justify-end gap-3 text-[10px] font-bold text-slate-400">
                  <button
                    type="button"
                    onClick={() => setLoginMethod('password')}
                    className={`pb-1 ${loginMethod === 'password' ? 'text-emerald-600 border-b-2 border-emerald-500' : 'hover:text-slate-600'}`}
                  >
                    学信邮箱/密码登录
                  </button>
                  <span>|</span>
                  <button
                    type="button"
                    onClick={() => setLoginMethod('code')}
                    className={`pb-1 ${loginMethod === 'code' ? 'text-emerald-600 border-b-2 border-emerald-500' : 'hover:text-slate-600'}`}
                  >
                    手机验证码登录
                  </button>
                </div>

                {errorMsg && (
                  <div className="p-3 bg-rose-50 text-rose-600 rounded-xl text-[11px] font-bold border border-rose-100 text-left">
                    ⚠️ {errorMsg}
                  </div>
                )}

                {loginMethod === 'password' ? (
                  <div className="space-y-3">
                    <div className="relative text-left">
                      <label className="text-[10px] font-black text-slate-400 block mb-1">手机号 / 校园教育邮箱</label>
                      <div className="relative">
                        <input
                          type="text"
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          placeholder="例如: student@edu.cn"
                          className="w-full pl-10 pr-4 py-2.5 bg-slate-55 bg-slate-50 border border-slate-100 hover:border-slate-200 focus:border-emerald-400 focus:bg-white rounded-xl text-xs text-slate-700 outline-none transition-all font-semibold"
                        />
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      </div>
                    </div>

                    <div className="relative text-left">
                      <label className="text-[10px] font-black text-slate-400 block mb-1">登录密码</label>
                      <div className="relative">
                        <input
                          type="password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="请输入密码 (不少于6位)"
                          className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-100 hover:border-slate-200 focus:border-emerald-400 focus:bg-white rounded-xl text-xs text-slate-700 outline-none transition-all font-semibold"
                        />
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="relative text-left">
                      <label className="text-[10px] font-black text-slate-400 block mb-1">在校手机号</label>
                      <div className="relative">
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="输入11位在校联系手机"
                          className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-100 hover:border-slate-200 focus:border-emerald-400 focus:bg-white rounded-xl text-xs text-slate-700 outline-none transition-all font-semibold"
                        />
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      </div>
                    </div>

                    <div className="relative text-left">
                      <label className="text-[10px] font-black text-slate-400 block mb-1">短信验证码</label>
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <input
                            type="text"
                            value={smsCode}
                            onChange={(e) => setSmsCode(e.target.value)}
                            placeholder="默认1234可快速通过"
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-5 border border-slate-100 hover:border-slate-200 focus:border-emerald-400 focus:bg-white rounded-xl text-xs text-slate-700 outline-none transition-all font-semibold"
                          />
                          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setSmsCode('1234');
                            alert('已向手机发送模拟验证码: 1234');
                          }}
                          className="px-3.5 text-[10px] font-bold bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl transition-all"
                        >
                          获取验证码
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Submitting button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 mt-4 bg-gradient-to-r from-yellow-450 from-amber-400 to-emerald-500 hover:from-amber-500 hover:to-emerald-600 text-slate-900 font-extrabold text-xs rounded-full shadow-lg shadow-emerald-500/10 active:scale-98 transition-all disabled:opacity-40 select-none cursor-pointer"
                >
                  {loading ? '正在解锁个人好物集柜...' : '确认登录 🚪'}
                </button>

                <div className="pt-2 flex items-center justify-center gap-1.5 text-[10px] text-slate-400 font-bold">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  <span>所有个人及支付信息均通过高校SSL实名学信层加密</span>
                </div>
              </motion.form>
            ) : (
              /* REGISTER VIEW */
              <motion.form
                key="register-form"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                onSubmit={handleRegister}
                className="space-y-3 max-h-[380px] overflow-y-auto pr-1"
              >
                {errorMsg && (
                  <div className="p-3 bg-rose-50 text-rose-600 rounded-xl text-[11px] font-bold border border-rose-100 text-left">
                    ⚠️ {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div className="text-left">
                    <label className="text-[10px] font-black text-slate-400 block mb-1">精美学长昵称</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        placeholder="例如: 派大星学兄"
                        className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-100 hover:border-slate-200 focus:border-emerald-400 focus:bg-white rounded-xl text-xs text-slate-700 outline-none transition-all font-semibold"
                      />
                      <User className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                    </div>
                  </div>

                  <div className="text-left">
                    <label className="text-[10px] font-black text-slate-400 block mb-1">手机号码</label>
                    <div className="relative">
                      <input
                        type="tel"
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value)}
                        placeholder="11位手机号"
                        className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-100 hover:border-slate-200 focus:border-emerald-400 focus:bg-white rounded-xl text-xs text-slate-700 outline-none transition-all font-semibold"
                      />
                      <Phone className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="text-left">
                    <label className="text-[10px] font-black text-slate-400 block mb-1">所属校园院系</label>
                    <div className="relative">
                      <select
                        value={regCollege}
                        onChange={(e) => setRegCollege(e.target.value)}
                        className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-100 hover:border-slate-200 focus:border-emerald-400 focus:bg-white rounded-xl text-[11px] text-slate-700 outline-none transition-all font-semibold appearance-none cursor-pointer"
                      >
                        {colleges.map((c, i) => <option key={i} value={c}>{c}</option>)}
                      </select>
                      <GraduationCap className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
                    </div>
                  </div>

                  <div className="text-left">
                    <label className="text-[10px] font-black text-slate-400 block mb-1">入学年级/学历</label>
                    <div className="relative">
                      <select
                        value={regGrade}
                        onChange={(e) => setRegGrade(e.target.value)}
                        className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-100 hover:border-slate-200 focus:border-emerald-400 focus:bg-white rounded-xl text-[11px] text-slate-700 outline-none transition-all font-semibold appearance-none cursor-pointer"
                      >
                        {grades.map((g, i) => <option key={i} value={g}>{g}</option>)}
                      </select>
                      <Sparkles className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="text-left">
                  <label className="text-[10px] font-black text-slate-400 block mb-1">锁屏/登录密码</label>
                  <div className="relative">
                    <input
                      type="password"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="设置一个安全登录密码 (至少6位)"
                      className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-100 hover:border-slate-200 focus:border-emerald-400 focus:bg-white rounded-xl text-xs text-slate-700 outline-none transition-all font-semibold"
                    />
                    <Lock className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                  </div>
                </div>

                {/* ID verification mockup check toggle */}
                <div 
                  onClick={() => setIsIdVerified(!isIdVerified)}
                  className={`p-3.5 border rounded-2xl flex items-start gap-3 transition-all cursor-pointer ${
                    isIdVerified 
                      ? 'border-emerald-200 bg-emerald-50/40 text-emerald-900' 
                      : 'border-slate-100 bg-slate-50/50 text-slate-500'
                  }`}
                >
                  <div className={`mt-0.5 rounded-full p-0.5 flex items-center justify-center ${isIdVerified ? 'bg-emerald-500 text-white' : 'border border-slate-300 w-4 h-4'}`}>
                    {isIdVerified && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </div>
                  <div className="text-left flex-1">
                    <h5 className="text-[11px] font-bold">配合学信网或校园邮箱快速实名认证 (推荐)</h5>
                    <p className="text-[10px] opacity-80 mt-0.5 leading-normal">
                      认证后会在昵称旁发放金色「学生认证」勋章，买家好感度提升 300% 🤩
                    </p>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 mt-4 bg-gradient-to-r from-yellow-450 from-amber-400 to-emerald-500 hover:from-amber-500 hover:to-emerald-600 text-slate-900 font-extrabold text-xs rounded-full shadow-lg shadow-emerald-500/10 active:scale-98 transition-all disabled:opacity-40 select-none cursor-pointer animate-pulse"
                >
                  {loading ? '正在同步录取库并生成中...' : '提交注册并登录校园卡 🎓'}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
