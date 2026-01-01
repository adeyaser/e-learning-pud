
import React, { useState } from 'react';
import { 
  User as UserIcon, 
  Lock, 
  Eye, 
  EyeOff, 
  ChevronRight, 
  ArrowLeft,
  ShieldCheck,
  Loader2,
  AlertCircle,
  Zap,
  Info
} from 'lucide-react';
import { StorageService, DEMO_USERS } from '../services/storage';
import { User, UserType } from '../types';

interface LoginViewProps {
  onLoginSuccess: (user: User) => void;
  onBack: () => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLoginSuccess, onBack }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });

  const handleDemoLogin = (user: User) => {
    setIsLoading(true);
    setTimeout(() => {
      onLoginSuccess(user);
    }, 800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    setTimeout(() => {
      const users = StorageService.getFile<User[]>('users', []);
      const user = users.find(u => u.username === formData.username && u.password === formData.password);

      if (user) {
        onLoginSuccess(user);
      } else {
        setError('Username atau password tidak valid.');
        setIsLoading(false);
      }
    }, 1200);
  };

  const roleColors: Record<UserType, string> = {
    superadmin: 'bg-red-500',
    admin: 'bg-blue-600',
    director: 'bg-purple-600',
    teacher: 'bg-emerald-500',
    parent: 'bg-amber-500',
    finance: 'bg-indigo-500'
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 lg:p-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 opacity-30" />
      
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 bg-white rounded-[3rem] lg:rounded-[4rem] shadow-2xl overflow-hidden relative z-10 border border-slate-100">
        
        {/* Left Side: Info & Demo Buttons */}
        <div className="p-8 lg:p-16 bg-slate-900 text-white flex flex-col">
          <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-white transition-all font-bold text-sm mb-12"><ArrowLeft size={20} /> Kembali</button>
          
          <div className="mb-12">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-3xl font-black shadow-xl mb-6">P</div>
            <h2 className="text-3xl font-bold leading-tight">Portal Akses <br /> <span className="text-blue-500">PAUD Cerdas.</span></h2>
            <p className="text-slate-400 mt-4 text-sm leading-relaxed">Gunakan fitur Quick Login di bawah untuk menguji hak akses (ACL) setiap departemen sekolah secara instan.</p>
          </div>

          <div className="space-y-4">
             <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <Zap size={14} className="text-yellow-400" /> Quick Demo Login (Pilih Role)
             </h4>
             <div className="grid grid-cols-2 gap-3">
                {DEMO_USERS.map((user) => (
                  <button 
                    key={user.user_type}
                    onClick={() => handleDemoLogin(user)}
                    className="p-3 bg-white/5 border border-white/10 rounded-2xl flex flex-col items-start gap-1 hover:bg-white/10 transition-all group"
                  >
                    <div className="flex items-center gap-2 w-full">
                       <div className={`w-2 h-2 rounded-full ${roleColors[user.user_type]}`}></div>
                       <span className="text-[10px] font-black uppercase text-slate-300">{user.user_type}</span>
                    </div>
                    <p className="text-xs font-bold text-white group-hover:text-blue-400 truncate w-full text-left">{user.full_name.split(' (')[0]}</p>
                  </button>
                ))}
             </div>
          </div>

          <div className="mt-auto pt-8 flex items-center gap-2 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
             <Info size={12} /> Password Demo Semua: 123
          </div>
        </div>

        {/* Right Side: Regular Login Form */}
        <div className="p-8 lg:p-20 flex flex-col justify-center bg-white">
          <div className="mb-10">
             <h3 className="text-3xl font-black text-slate-800 mb-2">Login Kredensial</h3>
             <p className="text-slate-400 text-sm font-medium">Masuk menggunakan username dan password terdaftar.</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl flex items-center gap-3 text-xs font-bold animate-in shake duration-300">
              <AlertCircle size={18} /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Username</label>
                <div className="relative">
                  <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <input 
                    required 
                    type="text" 
                    value={formData.username} 
                    onChange={e => setFormData({...formData, username: e.target.value})} 
                    placeholder="Input username..." 
                    className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-slate-700 focus:ring-2 focus:ring-blue-100 transition-all" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <input 
                    required 
                    type={showPassword ? 'text' : 'password'} 
                    value={formData.password} 
                    onChange={e => setFormData({...formData, password: e.target.value})} 
                    placeholder="••••••••" 
                    className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-12 text-sm font-bold text-slate-700 focus:ring-2 focus:ring-blue-100 transition-all" 
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-blue-500">
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            </div>

            <button type="submit" disabled={isLoading} className="w-full py-5 bg-blue-600 text-white rounded-3xl font-bold shadow-2xl shadow-blue-200 hover:bg-blue-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50 active:scale-[0.98]">
              {isLoading ? <Loader2 className="animate-spin" /> : <>Masuk Portal <ChevronRight size={20} /></>}
            </button>
          </form>

          <div className="mt-10 p-6 bg-blue-50 rounded-3xl border border-blue-100 flex items-start gap-4">
             <ShieldCheck size={24} className="text-blue-600 shrink-0" />
             <div className="text-[10px] text-slate-500 font-medium leading-relaxed italic">
               Aplikasi menggunakan Virtual JSON Database yang tersimpan di LocalStorage browser Anda. Semua data yang Anda buat akan tetap ada setelah refresh.
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginView;
