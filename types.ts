
export interface DailyTask {
  day: number;
  affirmation: string;
  meditation: string;
  prayer: string;
  exercise: string;
  completed: boolean;
}

export interface UserProgress {
  userId: string;
  userName: string;
  tasks: DailyTask[];
  lastActive: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  TODAY = 'TODAY',
  CHAT = 'CHAT',
  ADMIN = 'ADMIN'
}
