
import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  School, 
  BookOpen, 
  Calendar, 
  ClipboardCheck, 
  Video, 
  Gamepad2, 
  Settings,
  Baby,
  MessageSquare,
  FileText,
  Package,
  UserPlus,
  Wallet,
  Image as ImageIcon
} from 'lucide-react';
import { User, LearningArea, Class, Student, DailyActivity, ElearningModule, LearningGame, Quiz, Competency, QuizResult, RoleACL } from './types';

export const APP_NAME = "PAUD Cerdas";

export const BEAD_COLORS = {
  1: '#FF0000', 2: '#00FF00', 3: '#FFC0CB', 4: '#FFFF00', 5: '#ADD8E6', 
  6: '#800080', 7: '#FFFFFF', 8: '#8B4513', 9: '#0000FF', 10: '#FFD700'
};

// Konfigurasi Awal ACL untuk disimpan di acl.json
export const INITIAL_ACL: RoleACL[] = [
  {
    role: 'superadmin',
    permitted_menus: ['/', '/students', '/enrollments', '/classes', '/learning', '/assessment', '/elearning', '/finance', '/gallery', '/chats', '/reports', '/materials', '/games', '/settings'],
    permissions: { all: { can_view: true, can_create: true, can_edit: true, can_delete: true } }
  },
  {
    role: 'teacher',
    permitted_menus: ['/', '/students', '/classes', '/learning', '/assessment', '/elearning', '/gallery', '/chats', '/reports', '/materials', '/games'],
    permissions: { 
      students: { can_view: true, can_create: true, can_edit: true, can_delete: false },
      finance: { can_view: false, can_create: false, can_edit: false, can_delete: false }
    }
  },
  {
    role: 'parent',
    permitted_menus: ['/', '/elearning', '/games', '/chats', '/reports'],
    permissions: { 
      reports: { can_view: true, can_create: false, can_edit: false, can_delete: false }
    }
  },
  {
    role: 'finance',
    permitted_menus: ['/', '/finance', '/enrollments', '/reports'],
    permissions: { finance: { can_view: true, can_create: true, can_edit: true, can_delete: true } }
  }
];

export const MOCK_USER: User = {
  user_id: 4,
  username: "guru1",
  email: "guru1@paud.id",
  user_type: "teacher",
  full_name: "Dewi Kartika, S.Pd",
  profile_picture: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"
};

export const LEARNING_AREAS: LearningArea[] = [
  { area_id: 1, area_name: 'Practical Life', color_code: '#FF6B6B', icon: 'home', description: 'Kemandirian & Kehidupan Sehari-hari' },
  { area_id: 2, area_name: 'Sensorial', color_code: '#4ECDC4', icon: 'color_lens', description: 'Pengembangan Panca Indera' },
  { area_id: 3, area_name: 'Mathematics', color_code: '#45B7D1', icon: 'calculate', description: 'Logika & Angka Dasar' },
  { area_id: 4, area_name: 'Language', color_code: '#96CEB4', icon: 'translate', description: 'Literasi & Komunikasi' },
  { area_id: 5, area_name: 'Cultural', color_code: '#FFEAA7', icon: 'public', description: 'Sains, Geografi & Budaya' },
  { area_id: 6, area_name: 'Art & Music', color_code: '#DDA0DD', icon: 'music_note', description: 'Ekspresi Kreatif' }
];

export const MENU_ITEMS = [
  { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
  { name: 'Data Siswa', icon: <Baby size={20} />, path: '/students' },
  { name: 'Pendaftaran', icon: <UserPlus size={20} />, path: '/enrollments' },
  { name: 'Kelas', icon: <School size={20} />, path: '/classes' },
  { name: 'Kurikulum', icon: <BookOpen size={20} />, path: '/learning' },
  { name: 'Penilaian', icon: <ClipboardCheck size={20} />, path: '/assessment' },
  { name: 'E-Learning', icon: <Video size={20} />, path: '/elearning' },
  { name: 'Keuangan', icon: <Wallet size={20} />, path: '/finance' },
  { name: 'Galeri', icon: <ImageIcon size={20} />, path: '/gallery' },
  { name: 'Pesan', icon: <MessageSquare size={20} />, path: '/chats' },
  { name: 'Rapor', icon: <FileText size={20} />, path: '/reports' },
  { name: 'Material', icon: <Package size={20} />, path: '/materials' },
  { name: 'Games', icon: <Gamepad2 size={20} />, path: '/games' },
  { name: 'Settings', icon: <Settings size={20} />, path: '/settings' },
];

export const MOCK_STUDENTS: Student[] = [
  { student_id: 1, nis: 'PAUD-2024-0001', full_name: 'Alya Putri Ramadhani', birth_date: '2020-05-15', birth_place: 'Jakarta', gender: 'Perempuan', photo: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=150', status: 'Active' },
  { student_id: 2, nis: 'PAUD-2024-0002', full_name: 'Bryan Alexander', birth_date: '2020-03-20', birth_place: 'Bandung', gender: 'Laki-laki', photo: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=150', status: 'Active' }
];

export const MOCK_ACTIVITIES: DailyActivity[] = [
  { activity_id: 1, title: 'Praktik Menuang Air', content: 'Hari ini anak-anak belajar kemandirian melalui media air.', activity_date: '2024-03-15', area_id: 1, is_published: true, photos: ['https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400'] }
];

export const MOCK_QUIZZES: Quiz[] = [
  { quiz_id: 1, quiz_title: 'Warna Dasar', quiz_type: 'multiple_choice', start_date: '2024-03-15', end_date: '2024-03-20', passing_score: 75, questions: [] }
];

export const MOCK_QUIZ_RESULTS: QuizResult[] = [
  { result_id: 1, quiz_id: 1, student_id: 1, score: 100, status: 'Pass', completed_at: '2024-03-16 10:00' }
];

export const MOCK_GAMES: LearningGame[] = [
  { game_id: 1, game_title: 'Tangga Manik', game_description: 'Susun manik berwarna.', game_type: 'bead_stair', image_url: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400', min_score: 100 }
];

export const MOCK_FINANCE = [
  { id: 1, student_id: 1, name: 'Alya Putri Ramadhani', month: 'Maret', amount: 500000, status: 'Paid', date: '2024-03-05' }
];

export const MOCK_ENROLLMENTS = [
  { id: 1, name: 'Dinda Syifa', parent: 'Ibu Ratna', phone: '081234567890', date: '2024-03-10', status: 'Pending' }
];

/* Fix: Added missing MOCK_CLASSES */
export const MOCK_CLASSES: Class[] = [
  { class_id: 1, class_name: 'TK A-1 Bintang', class_level: 'TK A', academic_year: '2024/2025', current_students: 12, max_students: 20 },
  { class_id: 2, class_name: 'Playgroup Melati', class_level: 'Playgroup', academic_year: '2024/2025', current_students: 8, max_students: 15 }
];

/* Fix: Added missing MOCK_COMPETENCIES */
export const MOCK_COMPETENCIES: Competency[] = [
  { competency_id: 1, area_id: 1, competency_code: 'PL-01', competency_desc: 'Kemandirian Dasar', indicator: 'Mampu menuang air tanpa tumpah' },
  { competency_id: 2, area_id: 2, competency_code: 'SN-01', competency_desc: 'Diskriminasi Visual', indicator: 'Mampu membedakan gradasi warna' }
];

/* Fix: Added missing MOCK_MODULES */
export const MOCK_MODULES: ElearningModule[] = [
  { module_id: 1, module_title: 'Mengenal Warna', module_description: 'Belajar warna dasar melalui benda di sekitar.', class_level: 'TK A', area_id: 2, content_type: 'video', content_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration_minutes: 5 },
  { module_id: 2, module_title: 'Menuang Air', module_description: 'Latihan motorik halus menuang air.', class_level: 'Playgroup', area_id: 1, content_type: 'video', content_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration_minutes: 8 }
];

/* Fix: Added missing MOCK_CHATS */
export const MOCK_CHATS = [
  { id: 1, student: 'Alya Putri', parent: 'Andi', photo: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=150', time: '09:05', lastMsg: 'Selamat pagi Bu Guru...' },
  { id: 2, student: 'Bryan Alex', parent: 'Siska', photo: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=150', time: 'Yesterday', lastMsg: 'Terima kasih informasinya.' }
];

/* Fix: Added missing MOCK_MATERIALS */
export const MOCK_MATERIALS = [
  { id: 1, name: 'Pink Tower', area: 'Sensorial', status: 'Available' as const, shelf: 'A-1', photo: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400' },
  { id: 2, name: 'Golden Beads', area: 'Mathematics', status: 'Available' as const, shelf: 'B-2', photo: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400' }
];

/* Fix: Added missing MOCK_TEACHERS */
export const MOCK_TEACHERS: User[] = [
  { user_id: 4, username: "guru1", email: "guru1@paud.id", user_type: "teacher", full_name: "Dewi Kartika, S.Pd", profile_picture: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150" },
  { user_id: 5, username: "guru2", email: "ahmad@paud.id", user_type: "teacher", full_name: "Bpk. Ahmad, S.Pd", profile_picture: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150" }
];
