export type Screen = 'dashboard' | 'finance' | 'freelance' | 'habits';

export interface Habit {
  id: string;
  title: string;
  subtitle: string;
  streak: number;
  completed: boolean;
  icon: string;
  color: string;
}

export interface Transaction {
  id: string;
  title: string;
  category: string;
  amount: number;
  date: string;
  type: 'deducted' | 'received';
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  client: string;
  amount: number;
  dueDate: string;
  status: 'paid' | 'sent' | 'pending';
  icon: string;
}

export interface WealthBucket {
  id: string;
  title: string;
  subtitle: string;
  amount: number;
  targetPercent: number;
  icon: string;
  color: string;
}
