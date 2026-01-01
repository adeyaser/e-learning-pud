
export type UserType = 'superadmin' | 'admin' | 'director' | 'teacher' | 'parent' | 'finance';

export interface Permission {
  can_view: boolean;
  can_create: boolean;
  can_edit: boolean;
  can_delete: boolean;
}

export interface RoleACL {
  role: UserType;
  permitted_menus: string[]; 
  permissions: Record<string, Permission>; 
}

export interface User {
  user_id: number;
  username: string;
  password?: string;
  email: string;
  user_type: UserType;
  full_name: string;
  phone?: string;
  profile_picture?: string;
  student_id?: number;
}

export interface LandingPageData {
  hero: {
    title: string;
    subtitle: string;
    description: string;
    imageUrl: string;
    buttonText: string;
  };
  vision_mission: {
    vision: string;
    mission_items: { id: number; title: string; desc: string; icon: string }[];
  };
  footer: {
    address: string;
    phone: string;
    email: string;
    social: { instagram: string; facebook: string; youtube: string };
  };
}

export interface Student {
  student_id: number;
  nis: string;
  full_name: string;
  birth_date: string;
  birth_place: string;
  gender: 'Laki-laki' | 'Perempuan';
  photo?: string;
  status: 'Active' | 'Graduated' | 'Moved' | 'Inactive';
  parent_name?: string;
  parent_phone?: string;
  address?: string;
  medical_notes?: string;
}

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
}

export interface Quiz {
  quiz_id: number;
  quiz_title: string;
  quiz_type: 'game' | 'multiple_choice' | 'observation';
  start_date: string;
  end_date: string;
  passing_score: number;
  questions?: Question[];
}

export interface QuizResult {
  result_id: number;
  quiz_id: number;
  student_id: number;
  score: number;
  completed_at: string;
  status: 'Pass' | 'Fail';
}

export interface Class {
  class_id: number;
  class_name: string;
  class_level: 'Playgroup' | 'TK A' | 'TK B';
  academic_year: string;
  current_students: number;
  max_students: number;
}

export interface DailyActivity {
  activity_id: number;
  title: string;
  content: string;
  activity_date: string;
  area_id: number;
  photos?: string[];
  is_published: boolean;
  student_id?: number; 
}

export interface LearningGame {
  game_id: number;
  game_title: string;
  game_description: string;
  game_type: 'memory' | 'sorting' | 'bead_stair' | 'golden_beads' | 'practical_life' | 'stamp_game' | 'snake_game';
  image_url: string;
  min_score: number;
  categories?: string[];
  custom_items?: any[];
}

export interface FinanceRecord {
  id: number;
  student_id: number;
  name: string;
  month: string;
  amount: number;
  status: 'Paid' | 'Unpaid';
  date: string;
}

export interface LearningArea {
  area_id: number;
  area_name: string;
  color_code: string;
  icon: string;
  description: string;
}

export interface ElearningModule {
  module_id: number;
  module_title: string;
  module_description: string;
  class_level: string;
  area_id: number;
  content_type: 'video' | 'document' | 'interactive' | 'quiz';
  content_url: string;
  duration_minutes: number;
}

export interface Competency {
  competency_id: number;
  area_id: number;
  competency_code: string;
  competency_desc: string;
  indicator: string;
}
