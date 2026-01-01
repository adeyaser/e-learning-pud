
import React, { useState } from 'react';
import { Menu, X, Bell, Search, User, Baby, BookOpen, Package, UserPlus, ChevronRight, FileSearch, LogOut } from 'lucide-react';
import { MENU_ITEMS, APP_NAME } from '../constants';
import { User as UserType, RoleACL } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activePath: string;
  onNavigate: (path: string) => void;
  onLogout: () => void;
  user: UserType | null;
  acl: RoleACL[];
}

const Layout: React.FC<LayoutProps> = ({ children, activePath, onNavigate, onLogout, user, acl }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showNotif, setShowNotif] = useState(false);

  // Filter menu items berdasarkan ACL user
  const permittedMenus = MENU_ITEMS.filter(item => {
    const userRoleACL = acl.find(a => a.role === user?.user_type);
    return userRoleACL?.permitted_menus.includes(item.path);
  });

  return (
    <div className="min-h-screen flex bg-slate-50">
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-[60] lg:hidden" onClick={() => setIsSidebarOpen(false)} />
      )}

      <aside className={`fixed lg:static inset-y-0 left-0 w-64 bg-white shadow-xl transform transition-transform duration-300 z-[70] ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="h-full flex flex-col">
          <div className="p-6 flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('/')}>
            <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">P</div>
            <span className="text-xl font-bold text-slate-800">{APP_NAME}</span>
          </div>

          <nav className="flex-1 px-4 py-2 space-y-1 overflow-y-auto">
            {permittedMenus.map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => {
                  onNavigate(item.path);
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${activePath === item.path ? 'bg-blue-50 text-blue-600 font-semibold shadow-sm' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'}`}
              >
                <span className="pointer-events-none">{item.icon}</span>
                <span className="pointer-events-none">{item.name}</span>
              </button>
            ))}
          </nav>

          <div className="p-4 space-y-3 border-t border-slate-100 bg-white relative z-10">
            {/* Tombol Logout - Ditingkatkan reaktivitasnya */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onLogout();
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-red-500 bg-red-50/50 hover:bg-red-500 hover:text-white font-bold text-xs uppercase tracking-widest group cursor-pointer relative overflow-hidden"
            >
              <LogOut size={18} className="group-hover:scale-110 transition-transform pointer-events-none" />
              <span className="pointer-events-none">Keluar Sesi</span>
            </button>

            <div onClick={() => onNavigate('/settings')} className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl cursor-pointer hover:bg-blue-50 transition-all group">
              <img src={user?.profile_picture} className="w-10 h-10 rounded-full object-cover group-hover:ring-2 ring-blue-400 pointer-events-none" alt="" />
              <div className="flex-1 min-w-0 pointer-events-none">
                <p className="text-sm font-semibold text-slate-800 truncate">{user?.full_name}</p>
                <p className="text-[10px] text-blue-500 font-bold uppercase tracking-tight">{user?.user_type}</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30">
          <button className="lg:hidden p-2 text-slate-500 hover:bg-slate-50 rounded-lg" onClick={() => setIsSidebarOpen(true)}>
            <Menu size={24} />
          </button>
          
          <div className="flex-1 max-w-xl mx-8 hidden md:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input type="text" placeholder="Pencarian cepat sistem..." className="w-full bg-slate-50 border-none rounded-xl py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-100" />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button onClick={() => setShowNotif(!showNotif)} className="p-2 text-slate-500 hover:bg-slate-50 rounded-full relative">
              <Bell size={20} /><span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="w-px h-6 bg-slate-200"></div>
            <button onClick={() => onNavigate('/settings')} className="flex items-center gap-2 hover:bg-slate-50 p-1.5 rounded-xl transition-all">
              <span className="text-xs font-bold text-slate-700 hidden sm:block">{user?.username}</span>
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600"><User size={18} /></div>
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
};

export default Layout;
