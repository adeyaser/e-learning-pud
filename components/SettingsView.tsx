
import React, { useState, useEffect } from 'react';
import { 
  User as UserIcon, 
  Shield, 
  Save, 
  Camera, 
  LayoutGrid, 
  ShieldCheck, 
  ChevronRight, 
  X, 
  Globe, 
  Loader2, 
  CheckCircle, 
  Plus, 
  Trash2,
  UserPlus,
  Key,
  Users,
  Layout as LayoutIcon,
  Image as ImageIcon,
  Type,
  Target,
  Heart,
  Mail,
  LogOut
} from 'lucide-react';
import { StorageService } from '../services/storage';
import { User, RoleACL, UserType, LandingPageData } from '../types';

interface SettingsViewProps {
  onLogout: () => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'users' | 'acl' | 'cms'>('profile');
  const [isSaving, setIsSaving] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [activeUser, setActiveUser] = useState<User | null>(null);
  
  // Data States
  const [userList, setUserList] = useState<User[]>([]);
  const [aclList, setAclList] = useState<RoleACL[]>([]);
  const [landingData, setLandingData] = useState<LandingPageData | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('paud_active_user');
    if (saved) setActiveUser(JSON.parse(saved));
    
    setUserList(StorageService.getFile<User[]>('users', []));
    setAclList(StorageService.getFile<RoleACL[]>('acl', []));
    setLandingData(StorageService.getFile<LandingPageData>('landing', null as any));
  }, []);

  const handleSaveAll = () => {
    setIsSaving(true);
    StorageService.saveFile('users', userList);
    StorageService.saveFile('acl', aclList);
    if (landingData) StorageService.saveFile('landing', landingData);
    
    setTimeout(() => {
      setIsSaving(false);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }, 1500);
  };

  const addUser = () => {
    const newUser: User = {
      user_id: Date.now(),
      username: `user_${Date.now().toString().slice(-4)}`,
      password: '123',
      email: 'newuser@paud.id',
      user_type: 'teacher',
      full_name: 'Staf Baru',
      profile_picture: 'https://i.pravatar.cc/150'
    };
    setUserList([newUser, ...userList]);
  };

  const deleteUser = (id: number) => {
    if (id === activeUser?.user_id) return alert("Tidak bisa menghapus akun sendiri!");
    setUserList(prev => prev.filter(u => u.user_id !== id));
  };

  const toggleMenuPermission = (role: UserType, path: string) => {
    setAclList(prev => prev.map(a => {
      if (a.role === role) {
        const hasMenu = a.permitted_menus.includes(path);
        return {
          ...a,
          permitted_menus: hasMenu ? a.permitted_menus.filter(m => m !== path) : [...a.permitted_menus, path]
        };
      }
      return a;
    }));
  };

  type CrudKey = 'can_view' | 'can_create' | 'can_edit' | 'can_delete';
  const toggleCrudPermission = (role: UserType, path: string, key: CrudKey) => {
    setAclList(prev => prev.map(a => {
      if (a.role !== role) return a;
      const perms = { ...(a.permissions || {}) } as Record<string, any>;
      if (!perms[path]) perms[path] = { can_view: false, can_create: false, can_edit: false, can_delete: false };
      perms[path] = { ...perms[path], [key]: !perms[path][key] };
      return { ...a, permissions: perms } as RoleACL;
    }));
  };

  // CMS Handlers
  const addMissionItem = () => {
    if (!landingData) return;
    const newItem = { id: Date.now(), title: "Misi Baru", desc: "Deskripsi misi...", icon: "Target" };
    setLandingData({
      ...landingData,
      vision_mission: {
        ...landingData.vision_mission,
        mission_items: [...landingData.vision_mission.mission_items, newItem]
      }
    });
  };

  const removeMissionItem = (id: number) => {
    if (!landingData) return;
    setLandingData({
      ...landingData,
      vision_mission: {
        ...landingData.vision_mission,
        mission_items: landingData.vision_mission.mission_items.filter(m => m.id !== id)
      }
    });
  };

  const updateMissionItem = (id: number, field: string, value: string) => {
    if (!landingData) return;
    setLandingData({
      ...landingData,
      vision_mission: {
        ...landingData.vision_mission,
        mission_items: landingData.vision_mission.mission_items.map(m => m.id === id ? { ...m, [field]: value } : m)
      }
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20 relative">
      {showToast && (
        <div className="fixed bottom-10 right-10 z-[100] animate-in slide-in-from-bottom-10">
          <div className="bg-emerald-600 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3 font-bold border border-white/20">
            <CheckCircle size={20} /> File JSON Sinkron Berhasil!
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Pengaturan Sistem</h1>
          <p className="text-slate-500">Persistensi data modular melalui database virtual JSON.</p>
        </div>
        <div className="flex gap-3">
          <button 
            type="button"
            onClick={() => onLogout()} 
            className="px-6 py-3 bg-red-50 text-red-600 rounded-2xl font-bold hover:bg-red-100 transition-all flex items-center gap-2 shadow-sm active:scale-95 cursor-pointer"
          >
            <LogOut size={18} /> Keluar Sesi
          </button>
          <button onClick={handleSaveAll} disabled={isSaving} className="px-8 py-3 bg-blue-600 text-white rounded-2xl font-bold shadow-xl flex items-center gap-2 disabled:opacity-50 transition-all">
            {isSaving ? <Loader2 size={20} className="animate-spin" /> : <Save size={20} />} Update Database JSON
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-72 shrink-0">
          <div className="bg-white p-4 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-1">
             {(['profile', 'users', 'acl', 'cms'] as const).map(tab => (
               <button key={tab} type="button" onClick={() => setActiveTab(tab)} className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl font-bold text-xs transition-all ${activeTab === tab ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50'}`}>
                  <div className="flex items-center gap-3 capitalize">
                    {tab === 'profile' ? <UserIcon size={16}/> : tab === 'users' ? <Users size={16}/> : tab === 'acl' ? <ShieldCheck size={16}/> : <LayoutIcon size={16}/>}
                    <span>{tab === 'cms' ? 'CMS Landing' : tab === 'acl' ? 'Akses (ACL)' : tab === 'users' ? 'User DB' : tab}</span>
                  </div>
                  <ChevronRight size={12} />
               </button>
             ))}
          </div>
        </div>

        <div className="flex-1">
          {activeTab === 'profile' && activeUser && (
            <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden animate-in slide-in-from-right-4">
               <div className="p-10 border-b border-slate-100 flex items-center gap-8 bg-slate-50/50">
                  <img src={activeUser.profile_picture} className="w-24 h-24 rounded-3xl object-cover ring-4 ring-white shadow-xl" alt="" />
                  <div>
                    <h2 className="text-xl font-black text-slate-800">{activeUser.full_name}</h2>
                    <p className="text-xs font-bold text-blue-600 uppercase mt-1 tracking-widest">{activeUser.user_type} • ID: {activeUser.user_id}</p>
                  </div>
               </div>
               <div className="p-10 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Username</label><input type="text" readOnly value={activeUser.username} className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 text-sm font-bold text-slate-400" /></div>
                  <div className="space-y-2"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Email</label><input type="email" value={activeUser.email} className="w-full bg-slate-100 border-none rounded-xl py-3 px-4 text-sm font-bold text-slate-700" /></div>
               </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm p-8 animate-in slide-in-from-right-4 space-y-6">
               <div className="flex justify-between items-center">
                  <h3 className="text-lg font-black text-slate-800">Daftar Pengguna (users.json)</h3>
                  <button onClick={addUser} className="px-4 py-2 bg-blue-50 text-blue-600 rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-blue-600 hover:text-white transition-all"><UserPlus size={16} /> Tambah User</button>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {userList.map(u => (
                    <div key={u.user_id} className="p-4 border border-slate-100 rounded-2xl flex items-center gap-4 group hover:border-blue-200 transition-all">
                       <img src={u.profile_picture} className="w-12 h-12 rounded-xl object-cover" alt="" />
                       <div className="flex-1 min-w-0">
                          <p className="font-bold text-sm text-slate-800 truncate">{u.full_name}</p>
                          <p className="text-[10px] font-bold text-blue-500 uppercase">{u.user_type} • {u.username}</p>
                       </div>
                       <button onClick={() => deleteUser(u.user_id)} className="p-2 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"><Trash2 size={16}/></button>
                    </div>
                  ))}
               </div>
            </div>
          )}

          {activeTab === 'acl' && (
            <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm p-8 animate-in slide-in-from-right-4 space-y-8">
               <h3 className="text-lg font-black text-slate-800 flex items-center gap-3"><Shield size={20} className="text-blue-600" /> Hak Akses Menu (acl.json)</h3>
               <div className="space-y-10">
                  {aclList.map(roleAcl => (
                    <div key={roleAcl.role} className="space-y-4">
                       <div className="flex items-center gap-3 pb-2 border-b border-slate-100">
                          <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center"><Key size={14}/></div>
                          <h4 className="font-black text-sm uppercase tracking-widest text-slate-800">{roleAcl.role}</h4>
                       </div>
                       <div className="space-y-3">
                          {['/', '/students', '/enrollments', '/classes', '/learning', '/assessment', '/elearning', '/finance', '/gallery', '/chats', '/reports', '/materials', '/games', '/settings'].map(path => {
                            const perms = roleAcl.permissions && roleAcl.permissions[path];
                            const isAllowed = roleAcl.permitted_menus.includes(path);
                            return (
                              <div key={path} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <button onClick={() => toggleMenuPermission(roleAcl.role, path)} className={`px-3 py-1 rounded-lg text-xs font-black ${isAllowed ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' : 'bg-white text-slate-500 border border-slate-100'}`}>
                                    {path === '/' ? 'Home' : path.slice(1)}
                                  </button>
                                  <span className="text-[10px] text-slate-400">{isAllowed ? 'Allowed' : 'Hidden'}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <button type="button" onClick={() => toggleCrudPermission(roleAcl.role, path, 'can_view')} className={`px-2 py-1 rounded-lg text-[10px] font-bold ${perms?.can_view ? 'bg-blue-600 text-white' : 'bg-white text-slate-500 border border-slate-100'}`}>V</button>
                                  <button type="button" onClick={() => toggleCrudPermission(roleAcl.role, path, 'can_create')} className={`px-2 py-1 rounded-lg text-[10px] font-bold ${perms?.can_create ? 'bg-emerald-600 text-white' : 'bg-white text-slate-500 border border-slate-100'}`}>C</button>
                                  <button type="button" onClick={() => toggleCrudPermission(roleAcl.role, path, 'can_edit')} className={`px-2 py-1 rounded-lg text-[10px] font-bold ${perms?.can_edit ? 'bg-amber-500 text-white' : 'bg-white text-slate-500 border border-slate-100'}`}>E</button>
                                  <button type="button" onClick={() => toggleCrudPermission(roleAcl.role, path, 'can_delete')} className={`px-2 py-1 rounded-lg text-[10px] font-bold ${perms?.can_delete ? 'bg-red-600 text-white' : 'bg-white text-slate-500 border border-slate-100'}`}>D</button>
                                </div>
                              </div>
                            );
                          })}
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          )}

          {activeTab === 'cms' && landingData && (
            <div className="space-y-8 animate-in slide-in-from-right-4">
               {/* Hero Section Editor */}
               <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm p-8 space-y-6">
                  <div className="flex items-center gap-3 border-b border-slate-50 pb-4">
                     <ImageIcon className="text-blue-600" size={24} />
                     <h3 className="text-lg font-black text-slate-800">Landing Page Hero (landing.json)</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 px-1 uppercase">Hero Subtitle</label>
                        <input type="text" value={landingData.hero.subtitle} onChange={e => setLandingData({...landingData, hero: {...landingData.hero, subtitle: e.target.value}})} className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 text-sm font-bold" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 px-1 uppercase">Hero Title (Highlight)</label>
                        <input type="text" value={landingData.hero.title} onChange={e => setLandingData({...landingData, hero: {...landingData.hero, title: e.target.value}})} className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 text-sm font-bold" />
                     </div>
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-bold text-slate-400 px-1 uppercase">Deskripsi Narasi</label>
                     <textarea value={landingData.hero.description} onChange={e => setLandingData({...landingData, hero: {...landingData.hero, description: e.target.value}})} className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 text-sm font-bold h-24 resize-none" />
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-bold text-slate-400 px-1 uppercase">Background Image URL</label>
                     <input type="text" value={landingData.hero.imageUrl} onChange={e => setLandingData({...landingData, hero: {...landingData.hero, imageUrl: e.target.value}})} className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 text-sm font-bold" />
                  </div>
               </div>

               {/* Vision & Mission Editor */}
               <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm p-8 space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-50 pb-4">
                     <div className="flex items-center gap-3">
                        <Target className="text-purple-600" size={24} />
                        <h3 className="text-lg font-black text-slate-800">Filosofi & Misi</h3>
                     </div>
                     <button onClick={addMissionItem} className="p-2 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all"><Plus size={18}/></button>
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Teks Utama Visi</label>
                     <input type="text" value={landingData.vision_mission.vision} onChange={e => setLandingData({...landingData, vision_mission: {...landingData.vision_mission, vision: e.target.value}})} className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 text-sm font-bold" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     {landingData.vision_mission.mission_items.map((m) => (
                       <div key={m.id} className="p-4 border border-slate-100 rounded-2xl space-y-3 relative group">
                          <button onClick={() => removeMissionItem(m.id)} className="absolute top-2 right-2 p-1 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"><X size={14}/></button>
                          <input type="text" value={m.title} onChange={e => updateMissionItem(m.id, 'title', e.target.value)} className="w-full bg-slate-50 border-none rounded-lg py-2 px-3 text-xs font-bold" placeholder="Judul Misi" />
                          <textarea value={m.desc} onChange={e => updateMissionItem(m.id, 'desc', e.target.value)} className="w-full bg-slate-50 border-none rounded-lg py-2 px-3 text-[10px] h-16 resize-none" placeholder="Deskripsi detail..." />
                          <select value={m.icon} onChange={e => updateMissionItem(m.id, 'icon', e.target.value)} className="w-full bg-slate-50 border-none rounded-lg py-2 px-3 text-[10px] font-bold">
                             <option value="Target">Icon: Target</option>
                             <option value="Heart">Icon: Heart</option>
                             <option value="Globe">Icon: Globe</option>
                          </select>
                       </div>
                     ))}
                  </div>
               </div>

               {/* Footer & Social Editor */}
               <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm p-8 space-y-6">
                  <div className="flex items-center gap-3 border-b border-slate-50 pb-4">
                     <Mail className="text-emerald-600" size={24} />
                     <h3 className="text-lg font-black text-slate-800">Kontak & Footer</h3>
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-bold text-slate-400 px-1 uppercase">Alamat Lengkap</label>
                     <textarea value={landingData.footer.address} onChange={e => setLandingData({...landingData, footer: {...landingData.footer, address: e.target.value}})} className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 text-sm font-bold h-20 resize-none" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 px-1 uppercase">Email Sekolah</label>
                        <input type="email" value={landingData.footer.email} onChange={e => setLandingData({...landingData, footer: {...landingData.footer, email: e.target.value}})} className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 text-sm font-bold" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 px-1 uppercase">No. WhatsApp</label>
                        <input type="text" value={landingData.footer.phone} onChange={e => setLandingData({...landingData, footer: {...landingData.footer, phone: e.target.value}})} className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 text-sm font-bold" />
                     </div>
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-bold text-slate-400 px-1 uppercase">Instagram Username</label>
                     <input type="text" value={landingData.footer.social.instagram} onChange={e => setLandingData({...landingData, footer: {...landingData.footer, social: {...landingData.footer.social, instagram: e.target.value}}})} className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 text-sm font-bold" />
                  </div>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
