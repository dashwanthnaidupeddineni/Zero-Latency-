export enum View {
  HOME = 'HOME',
  COURSES = 'COURSES',
  DASHBOARD = 'DASHBOARD',
  TEACHER_AI = 'TEACHER_AI',
  LEARNING = 'LEARNING',
}

export interface Course {
  id: string;
  title: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  students: number;
  rating: number;
  image: string;
  instructor: string;
  price: number; // 0 for free
}

export interface Stat {
  label: string;
  value: string | number;
  change?: string;
  positive?: boolean;
}

export interface LessonPlan {
  topic: string;
  gradeLevel: string;
  duration: string;
  objectives: string[];
  materials: string[];
  activities: {
    time: string;
    title: string;
    description: string;
  }[];
  assessment: string;
}

export interface SyllabusModule {
  title: string;
  description: string;
  topics: string[];
}

export interface TopicContent {
  title: string;
  explanation: string; // Markdown supported text
  keyTakeaways: string[];
  codeExample?: string;
  language?: string;
  videoSearchTerm: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
