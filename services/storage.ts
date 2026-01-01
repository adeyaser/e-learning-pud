
import { 
  MOCK_USER, 
  MOCK_STUDENTS, 
  MOCK_ACTIVITIES, 
  MOCK_QUIZZES, 
  MOCK_QUIZ_RESULTS, 
  MOCK_GAMES, 
  MOCK_FINANCE,
  MOCK_ENROLLMENTS,
  INITIAL_ACL
} from '../constants';
import { LandingPageData, User } from '../types';

const DB_PREFIX = 'paud_db_';

const DEFAULT_LANDING: LandingPageData = {
  hero: {
    title: "Masa Depan",
    subtitle: "Membentuk",
    description: "Platform edukasi Montessori terpadu yang membantu orang tua dan guru memantau setiap langkah kecil dalam tumbuh kembang buah hati secara holistik.",
    imageUrl: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&h=800&fit=crop",
    buttonText: "Mulai Belajar Sekarang"
  },
  vision_mission: {
    vision: "Membangun ekosistem pendidikan anak usia dini yang memerdekakan potensi alami anak.",
    mission_items: [
      { id: 1, title: "Visi Utama", desc: "Menjadi individu yang mandiri, berempati, dan pembelajar sepanjang hayat.", icon: "Target" },
      { id: 2, title: "Misi Karakter", desc: "Menyediakan lingkungan yang aman dan penuh kasih sayang bagi eksplorasi anak.", icon: "Heart" },
      { id: 3, title: "Misi Akademik", desc: "Menerapkan standar Montessori internasional yang mengintegrasikan panca indera.", icon: "Globe" }
    ]
  },
  footer: {
    address: "Gedung Pendidikan Cerdas, Jl. Montessori Raya No. 12, Jakarta Selatan, 12110.",
    phone: "+62 (21) 555-0123",
    email: "hubungi@paudcerdas.sch.id",
    social: {
      instagram: "paudcerdas.id",
      facebook: "PAUD Cerdas Official",
      youtube: "PAUD Cerdas TV"
    }
  }
};

// Definisi User Demo untuk setiap Role
export const DEMO_USERS: User[] = [
  { 
    user_id: 101, username: 'superadmin', password: '123', email: 'root@paud.id', 
    user_type: 'superadmin', full_name: 'Bpk. Rizky (Superadmin)', 
    profile_picture: 'https://i.pravatar.cc/150?u=rizky' 
  },
  { 
    user_id: 102, username: 'admin', password: '123', email: 'admin@paud.id', 
    user_type: 'admin', full_name: 'Siska Admin', 
    profile_picture: 'https://i.pravatar.cc/150?u=siska' 
  },
  { 
    user_id: 103, username: 'director', password: '123', email: 'director@paud.id', 
    user_type: 'director', full_name: 'Ibu Ratna (Direktur)', 
    profile_picture: 'https://i.pravatar.cc/150?u=ratna' 
  },
  { 
    user_id: 104, username: 'teacher', password: '123', email: 'dewi@paud.id', 
    user_type: 'teacher', full_name: 'Ibu Dewi Kartika, S.Pd', 
    profile_picture: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150' 
  },
  { 
    user_id: 105, username: 'parent', password: '123', email: 'andi@parent.id', 
    user_type: 'parent', full_name: 'Bpk. Andi (Wali Alya)', student_id: 1, 
    profile_picture: 'https://i.pravatar.cc/150?u=andi' 
  },
  { 
    user_id: 106, username: 'finance', password: '123', email: 'finance@paud.id', 
    user_type: 'finance', full_name: 'Ibu Maya (Bendahara)', 
    profile_picture: 'https://i.pravatar.cc/150?u=maya' 
  }
];

export const StorageService = {
  getFile: <T>(fileName: string, defaultValue: T): T => {
    const data = localStorage.getItem(DB_PREFIX + fileName);
    if (!data) {
      localStorage.setItem(DB_PREFIX + fileName, JSON.stringify(defaultValue));
      return defaultValue;
    }
    return JSON.parse(data);
  },

  saveFile: <T>(fileName: string, data: T): void => {
    localStorage.setItem(DB_PREFIX + fileName, JSON.stringify(data));
  },

  initDatabase: () => {
    // Inisialisasi Users dengan User Demo
    StorageService.getFile('users', DEMO_USERS);
    StorageService.getFile('students', MOCK_STUDENTS);
    StorageService.getFile('activities', MOCK_ACTIVITIES);
    StorageService.getFile('quizzes', MOCK_QUIZZES);
    StorageService.getFile('quiz_results', MOCK_QUIZ_RESULTS);
    StorageService.getFile('games', MOCK_GAMES);
    StorageService.getFile('finance', MOCK_FINANCE);
    StorageService.getFile('enrollments', MOCK_ENROLLMENTS);
    StorageService.getFile('acl', INITIAL_ACL);
    StorageService.getFile('landing', DEFAULT_LANDING);
  },

  getCollection: (name: string) => StorageService.getFile(name, []),
  
  saveToCollection: (name: string, newItem: any) => {
    const data = StorageService.getFile<any[]>(name, []);
    const updated = [newItem, ...data];
    StorageService.saveFile(name, updated);
    return updated;
  },

  updateInCollection: (name: string, idKey: string, idValue: any, updatedItem: any) => {
    const data = StorageService.getFile<any[]>(name, []);
    const updated = data.map(item => item[idKey] === idValue ? { ...item, ...updatedItem } : item);
    StorageService.saveFile(name, updated);
    return updated;
  },

  deleteFromCollection: (name: string, idKey: string, idValue: any) => {
    const data = StorageService.getFile<any[]>(name, []);
    const updated = data.filter(item => item[idKey] !== idValue);
    StorageService.saveFile(name, updated);
    return updated;
  }
};
