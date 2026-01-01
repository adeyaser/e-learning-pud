
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import DashboardView from './components/DashboardView';
import StudentsView from './components/StudentsView';
import AttendanceView from './components/AttendanceView';
import LearningView from './components/LearningView';
import AssessmentView from './components/AssessmentView';
import ElearningView from './components/ElearningView';
import GamesView from './components/GamesView';
import ClassesView from './components/ClassesView';
import ChatView from './components/ChatView';
import ReportsView from './components/ReportsView';
import MaterialsView from './components/MaterialsView';
import EnrollmentsView from './components/EnrollmentsView';
import SettingsView from './components/SettingsView';
import LandingView from './components/LandingView';
import LoginView from './components/LoginView';
import FinanceView from './components/FinanceView';
import GalleryView from './components/GalleryView';
import PublicCurriculumView from './components/PublicCurriculumView';
import PublicAboutView from './components/PublicAboutView';
import PublicGalleryView from './components/PublicGalleryView';
import { StorageService } from './services/storage';
import { User, RoleACL } from './types';

type ViewType = '/' | '/students' | '/classes' | '/learning' | '/attendance' | '/assessment' | '/elearning' | '/games' | '/chats' | '/reports' | '/materials' | '/enrollments' | '/settings' | '/finance' | '/gallery' | '/curriculum' | '/about' | '/public-gallery';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoginView, setIsLoginView] = useState(false);
  const [currentPath, setCurrentPath] = useState<ViewType>('/');
  const [user, setUser] = useState<User | null>(null);
  const [acl, setAcl] = useState<RoleACL[]>([]);
  const [selectedStudentIdForReport, setSelectedStudentIdForReport] = useState<number | null>(null);

  // Inisialisasi Database JSON saat aplikasi pertama kali berjalan
  useEffect(() => {
    StorageService.initDatabase();
    const loadedAcl = StorageService.getFile<RoleACL[]>('acl', []);
    setAcl(loadedAcl);

    // Cek sesi yang ada di localStorage
    const savedUser = localStorage.getItem('paud_active_user');
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        setIsAuthenticated(true);
      } catch (e) {
        localStorage.removeItem('paud_active_user');
      }
    }
  }, []);

  const handleLoginSuccess = (userData: User) => {
    localStorage.setItem('paud_active_user', JSON.stringify(userData));
    setUser(userData);
    setIsAuthenticated(true);
    setIsLoginView(false);
    setCurrentPath('/');
  };

  const handleLogout = () => {
    // Membersihkan sesi secara instan
    localStorage.removeItem('paud_active_user');
    setUser(null);
    setIsAuthenticated(false);
    setIsLoginView(true);
    setCurrentPath('/');
  };

  const handleNavigation = (path: string, studentId?: number) => {
    if (studentId) {
      setSelectedStudentIdForReport(studentId);
    }
    
    // Check ACL before navigation
    const userRoleACL = acl.find(a => a.role === user?.user_type);
    const isPublicPath = ['/curriculum', '/about', '/public-gallery'].includes(path);
    
    if (userRoleACL?.permitted_menus.includes(path) || isPublicPath || path === '/') {
      setCurrentPath(path as ViewType);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (isAuthenticated) {
      alert("Akses Ditolak: Anda tidak memiliki izin untuk modul ini.");
    }
  };

  const renderDashboardView = () => {
    switch (currentPath) {
      case '/':
        return <DashboardView onNavigate={handleNavigation} />;
      case '/students':
        return <StudentsView onNavigate={handleNavigation} />;
      case '/classes':
        return <ClassesView />;
      case '/learning':
        return <LearningView />;
      case '/attendance':
        return <AttendanceView />;
      case '/assessment':
        return <AssessmentView />;
      case '/elearning':
        return <ElearningView />;
      case '/games':
        return <GamesView />;
      case '/chats':
        return <ChatView />;
      case '/reports':
        return (
          <ReportsView 
            initialStudentId={selectedStudentIdForReport} 
            onClearInitial={() => setSelectedStudentIdForReport(null)}
          />
        );
      case '/materials':
        return <MaterialsView />;
      case '/enrollments':
        return <EnrollmentsView />;
      case '/settings':
        return <SettingsView onLogout={handleLogout} />;
      case '/finance':
        return <FinanceView />;
      case '/gallery':
        return <GalleryView />;
      default:
        return <DashboardView onNavigate={handleNavigation} />;
    }
  };

  if (!isAuthenticated) {
    if (currentPath === '/curriculum') return <PublicCurriculumView onBack={() => setCurrentPath('/')} />;
    if (currentPath === '/about') return <PublicAboutView onBack={() => setCurrentPath('/')} />;
    if (currentPath === '/public-gallery') return <PublicGalleryView onBack={() => setCurrentPath('/')} />;
    
    if (isLoginView) return <LoginView onLoginSuccess={handleLoginSuccess} onBack={() => setIsLoginView(false)} />;
    
    return <LandingView onLoginClick={() => setIsLoginView(true)} onNavigate={handleNavigation} />;
  }

  return (
    <Layout 
      activePath={currentPath} 
      onNavigate={handleNavigation}
      onLogout={handleLogout}
      user={user}
      acl={acl}
    >
      {renderDashboardView()}
    </Layout>
  );
};

export default App;
