import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, Session, CoinTransaction } from '../types';

const MOCK_USERS: User[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice@ftu2.edu',
    role: 'both',
    topics: ['Mathematics', 'Study Skills', 'Time Management'],
    description: 'Senior math major. I love helping others understand complex concepts and organizing their study schedules.',
    experience: 'Tutored calculus for 2 years. President of the Math Club.',
    coins: 150,
  },
  {
    id: '2',
    name: 'Bob Smith',
    email: 'bob@ftu2.edu',
    role: 'mentor',
    topics: ['Computer Science', 'Early Career Guidance'],
    description: 'CS grad student with industry experience. Happy to review resumes or help with algorithms.',
    experience: 'Software Engineering Intern at TechCorp. TA for Intro to CS.',
    coins: 300,
  },
  {
    id: '3',
    name: 'Charlie Davis',
    email: 'charlie@ftu2.edu',
    role: 'mentee',
    topics: ['Personal Development', 'Student Life'],
    description: 'Freshman looking for advice on balancing academics and extracurriculars.',
    experience: 'High school debate team captain.',
    coins: 50,
  },
  {
    id: '4',
    name: 'Diana Prince',
    email: 'diana@ftu2.edu',
    role: 'mentor',
    topics: ['Physics', 'Competitions'],
    description: 'Physics enthusiast. I can help you prepare for science competitions and understand quantum mechanics.',
    experience: 'Won the National Physics Olympiad. Research assistant in the Quantum Lab.',
    coins: 220,
  },
];

const MOCK_SESSIONS: Session[] = [
  {
    id: 's1',
    mentorId: '2',
    menteeId: '1',
    topic: 'Computer Science',
    status: 'completed',
    date: '2023-10-15T10:00:00Z',
    feedback: {
      rating: 5,
      comment: 'Bob was incredibly helpful with my data structures assignment!',
    },
  },
  {
    id: 's2',
    mentorId: '1',
    menteeId: '3',
    topic: 'Study Skills',
    status: 'pending',
    date: '2023-10-20T14:00:00Z',
  },
];

const MOCK_TRANSACTIONS: CoinTransaction[] = [
  {
    id: 't1',
    userId: '1',
    amount: 50,
    type: 'earned',
    description: 'Mentored Charlie in Study Skills',
    date: '2023-10-10T09:00:00Z',
  },
  {
    id: 't2',
    userId: '1',
    amount: -30,
    type: 'spent',
    description: 'Received mentoring from Bob in CS',
    date: '2023-10-15T11:00:00Z',
  },
  {
    id: 't3',
    userId: '1',
    amount: 10,
    type: 'ad',
    description: 'Watched an advertisement',
    date: '2023-10-18T16:00:00Z',
  },
];

interface AppContextType {
  currentUser: User | null;
  login: (email: string) => void;
  logout: () => void;
  register: (user: Omit<User, 'id' | 'coins'>) => void;
  users: User[];
  sessions: Session[];
  transactions: CoinTransaction[];
  updateProfile: (updates: Partial<User>) => void;
  confirmSession: (sessionId: string, feedback: { rating: number; comment: string }) => void;
  earnCoinsFromAd: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(MOCK_USERS[0]); // Auto-login as Alice for preview
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [sessions, setSessions] = useState<Session[]>(MOCK_SESSIONS);
  const [transactions, setTransactions] = useState<CoinTransaction[]>(MOCK_TRANSACTIONS);

  const login = (email: string) => {
    const user = users.find((u) => u.email === email);
    if (user) setCurrentUser(user);
    else alert('User not found. Try alice@ftu2.edu');
  };

  const logout = () => setCurrentUser(null);

  const register = (newUser: Omit<User, 'id' | 'coins'>) => {
    const user: User = {
      ...newUser,
      id: Math.random().toString(36).substr(2, 9),
      coins: 100, // Starting bonus
    };
    setUsers([...users, user]);
    setCurrentUser(user);
    
    setTransactions(prev => [
      {
        id: Math.random().toString(36).substr(2, 9),
        userId: user.id,
        amount: 100,
        type: 'earned',
        description: 'Welcome bonus',
        date: new Date().toISOString(),
      },
      ...prev
    ]);
  };

  const updateProfile = (updates: Partial<User>) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, ...updates };
    setCurrentUser(updatedUser);
    setUsers(users.map((u) => (u.id === currentUser.id ? updatedUser : u)));
  };

  const confirmSession = (sessionId: string, feedback: { rating: number; comment: string }) => {
    if (!currentUser) return;
    
    setSessions(
      sessions.map((s) =>
        s.id === sessionId ? { ...s, status: 'completed', feedback } : s
      )
    );

    const session = sessions.find((s) => s.id === sessionId);
    if (session) {
      // Deduct coins from mentee (current user)
      updateProfile({ coins: currentUser.coins - 30 });
      setTransactions(prev => [
        {
          id: Math.random().toString(36).substr(2, 9),
          userId: currentUser.id,
          amount: -30,
          type: 'spent',
          description: `Completed session with mentor`,
          date: new Date().toISOString(),
        },
        ...prev
      ]);

      // Add coins to mentor
      const mentor = users.find(u => u.id === session.mentorId);
      if (mentor) {
        setUsers(users.map(u => u.id === mentor.id ? { ...u, coins: u.coins + 30 } : u));
        setTransactions(prev => [
          {
            id: Math.random().toString(36).substr(2, 9),
            userId: mentor.id,
            amount: 30,
            type: 'earned',
            description: `Mentored ${currentUser.name}`,
            date: new Date().toISOString(),
          },
          ...prev
        ]);
      }
    }
  };

  const earnCoinsFromAd = () => {
    if (!currentUser) return;
    updateProfile({ coins: currentUser.coins + 10 });
    setTransactions(prev => [
      {
        id: Math.random().toString(36).substr(2, 9),
        userId: currentUser.id,
        amount: 10,
        type: 'ad',
        description: 'Watched an advertisement',
        date: new Date().toISOString(),
      },
      ...prev
    ]);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        login,
        logout,
        register,
        users,
        sessions,
        transactions,
        updateProfile,
        confirmSession,
        earnCoinsFromAd,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
