
import React, { useState, useEffect } from 'react';
import { 
  ChevronRight, 
  ArrowRight, 
  Sparkles,
  LayoutGrid,
  Heart,
  Globe,
  MapPin,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Youtube,
  MessageCircle,
  Target,
  Trophy,
  Calendar
} from 'lucide-react';
import { LEARNING_AREAS, APP_NAME } from '../constants';
import { StorageService } from '../services/storage';
import { LandingPageData } from '../types';

interface LandingViewProps {
  onLoginClick: () => void;
  onNavigate?: (path: string) => void;
}

const LandingView: React.FC<LandingViewProps> = ({ onLoginClick, onNavigate }) => {
  const [data, setData] = useState<LandingPageData | null>(null);

  useEffect(() => {
    // Memastikan database terinisialisasi sebelum mengambil data
    StorageService.initDatabase();
    const landingData = StorageService.getFile<LandingPageData>('landing', null as any);
    if (landingData && landingData.hero) {
      setData(landingData);
    }
  }, []);

  // Tampilan Loader jika data belum siap
  if (!data || !data.hero) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 gap-4">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-slate-400 font-bold text-sm animate-pulse uppercase tracking-widest">Menyiapkan Pengalaman Montessori...</p>
      </div>
    );
  }

  const IconMap: any = { Target, Heart, Globe };

  return (
    <div className="min-h-screen bg-white selection:bg-blue-100 selection:text-blue-600">
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 lg:px-20 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate?.('/')}>
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">P</div>
          <span className="text-xl font-bold text-slate-800 tracking-tight">{APP_NAME}</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-500">
          <button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="hover:text-blue-600 transition-all">Beranda</button>
          <button onClick={() => onNavigate?.('/curriculum')} className="hover:text-blue-600 transition-all">Kurikulum</button>
          <button onClick={() => onNavigate?.('/about')} className="hover:text-blue-600 transition-all">Tentang Kami</button>
        </div>
        <button onClick={onLoginClick} className="px-6 py-2.5 bg-slate-900 text-white rounded-xl font-bold text-sm shadow-xl hover:bg-blue-600 transition-all active:scale-95">
          Masuk Portal
        </button>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center overflow-hidden">
        <div className="space-y-8 animate-in slide-in-from-left-8 duration-700">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-xs font-black uppercase tracking-widest">
            <Sparkles size={14} /> Montessori Method Certified
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1]">
            {data.hero.subtitle} <span className="text-blue-600">{data.hero.title}</span> dengan Cinta & Mandiri.
          </h1>
          <p className="text-lg text-slate-500 leading-relaxed max-w-lg">
            {data.hero.description}
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <button onClick={onLoginClick} className="px-8 py-4 bg-blue-600 text-white rounded-[2rem] font-bold shadow-2xl shadow-blue-200 hover:bg-blue-700 transition-all flex items-center gap-2 group">
              {data.hero.buttonText} <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button onClick={() => onNavigate?.('/curriculum')} className="px-8 py-4 bg-white border border-slate-200 text-slate-600 rounded-[2rem] font-bold hover:bg-slate-50 transition-all flex items-center gap-2">
              <LayoutGrid size={20} /> Lihat Kurikulum
            </button>
          </div>
        </div>
        <div className="relative animate-in zoom-in duration-1000">
           <img src={data.hero.imageUrl} className="w-full h-[600px] object-cover rounded-[4rem] shadow-2xl relative z-10" alt="Montessori Activity" />
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 px-6 lg:px-20 bg-slate-50 rounded-[4rem] lg:rounded-[6rem] -mt-10 relative z-20">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em] mb-4">Filosofi & Tujuan</h2>
          <h3 className="text-3xl lg:text-4xl font-bold text-slate-900 leading-tight">
            {data.vision_mission.vision}
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.vision_mission.mission_items.map((item) => {
            const Icon = IconMap[item.icon] || Target;
            return (
              <div key={item.id} className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <Icon size={32} />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h4>
                <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-24 px-6 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {LEARNING_AREAS.map((area) => (
            <div key={area.area_id} className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 hover:shadow-xl transition-all group cursor-pointer" onClick={() => onNavigate?.('/curriculum')}>
               <div className="w-14 h-14 rounded-2xl mb-8 flex items-center justify-center text-white shadow-lg" style={{ backgroundColor: area.color_code }}>
                  <LayoutGrid size={28} />
               </div>
               <h4 className="text-xl font-bold text-slate-800 mb-4">{area.area_name}</h4>
               <p className="text-sm text-slate-500 leading-relaxed mb-8">{area.description}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-slate-900 text-slate-300 pt-24 pb-10 px-6 lg:px-20 rounded-t-[4rem] lg:rounded-t-[6rem]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">P</div>
              <span className="text-xl font-bold text-white tracking-tight">{APP_NAME}</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">Membimbing perkembangan alami anak melalui lingkungan yang disiapkan dengan cinta.</p>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-bold text-sm uppercase tracking-widest">Informasi Kontak</h4>
            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-4">
                <MapPin className="text-blue-500 shrink-0" size={20} />
                <p className="leading-relaxed">{data.footer.address}</p>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="text-blue-500 shrink-0" size={20} />
                <p>{data.footer.phone}</p>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="text-blue-500 shrink-0" size={20} />
                <p>{data.footer.email}</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
             <h4 className="text-white font-bold text-sm uppercase tracking-widest">Media Sosial</h4>
             <div className="flex gap-4">
                <a href={`https://instagram.com/${data.footer.social.instagram}`} target="_blank" className="p-3 bg-white/5 rounded-xl hover:bg-blue-600 transition-all"><Instagram size={20} /></a>
                <a href="#" className="p-3 bg-white/5 rounded-xl hover:bg-blue-600 transition-all"><Facebook size={20} /></a>
                <a href="#" className="p-3 bg-white/5 rounded-xl hover:bg-blue-600 transition-all"><Youtube size={20} /></a>
             </div>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-800 text-center">
          <p className="text-xs font-medium text-slate-500">© 2024 PAUD Cerdas - Sistem Informasi Montessori Terpadu.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingView;
