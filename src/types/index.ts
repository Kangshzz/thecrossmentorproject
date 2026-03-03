export type Role = 'mentor' | 'mentee' | 'both';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  topics: string[];
  description: string;
  experience: string;
  coins: number;
  avatarUrl?: string;
}

export interface Session {
  id: string;
  mentorId: string;
  menteeId: string;
  topic: string;
  status: 'pending' | 'completed';
  date: string;
  feedback?: {
    rating: number;
    comment: string;
  };
}

export interface CoinTransaction {
  id: string;
  userId: string;
  amount: number;
  type: 'earned' | 'spent' | 'ad';
  description: string;
  date: string;
}
