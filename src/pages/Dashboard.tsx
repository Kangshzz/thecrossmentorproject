import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Coins, Users, CalendarCheck, ArrowRight, History } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { currentUser, sessions, transactions } = useAppContext();

  if (!currentUser) return null;

  const pendingSessions = sessions.filter(
    (s) => (s.mentorId === currentUser.id || s.menteeId === currentUser.id) && s.status === 'pending'
  );

  const recentTransactions = transactions
    .filter((t) => t.userId === currentUser.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-neutral-900 tracking-tight">Welcome back, {currentUser.name.split(' ')[0]}</h1>
        <p className="text-neutral-500 mt-1">Here's what's happening with your mentoring journey.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-neutral-100 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-neutral-900">Coin Balance</h2>
            <div className="w-10 h-10 bg-amber-50 text-amber-500 rounded-xl flex items-center justify-center">
              <Coins className="w-5 h-5" />
            </div>
          </div>
          <div className="text-4xl font-bold text-neutral-900 mb-2">{currentUser.coins}</div>
          <p className="text-sm text-neutral-500 mb-6">Available to spend on mentoring</p>
          <div className="mt-auto flex gap-2">
            <Link to="/earn-coins" className="text-sm font-medium text-indigo-600 bg-indigo-50 px-4 py-2 rounded-lg hover:bg-indigo-100 transition-colors flex-1 text-center">
              Earn More
            </Link>
            <Link to="/history" className="text-sm font-medium text-neutral-600 bg-neutral-100 px-4 py-2 rounded-lg hover:bg-neutral-200 transition-colors flex-1 text-center">
              History
            </Link>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-neutral-100 flex flex-col md:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-neutral-900">Pending Sessions</h2>
            <div className="w-10 h-10 bg-indigo-50 text-indigo-500 rounded-xl flex items-center justify-center">
              <CalendarCheck className="w-5 h-5" />
            </div>
          </div>
          
          {pendingSessions.length > 0 ? (
            <div className="space-y-3 flex-1">
              {pendingSessions.map((session) => (
                <div key={session.id} className="flex items-center justify-between p-4 rounded-2xl bg-neutral-50 border border-neutral-100">
                  <div>
                    <div className="font-medium text-neutral-900">{session.topic}</div>
                    <div className="text-sm text-neutral-500">
                      {new Date(session.date).toLocaleDateString()} • {session.mentorId === currentUser.id ? 'Mentoring' : 'Receiving'}
                    </div>
                  </div>
                  <Link to="/sessions" className="text-indigo-600 hover:text-indigo-700 p-2">
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-6">
              <p className="text-neutral-500 mb-4">No pending sessions right now.</p>
              <Link to="/browse" className="text-sm font-medium text-white bg-indigo-600 px-6 py-2.5 rounded-xl hover:bg-indigo-700 transition-colors">
                Find a Peer
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-neutral-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-neutral-900">Recent Activity</h2>
            <Link to="/history" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">View all</Link>
          </div>
          
          {recentTransactions.length > 0 ? (
            <div className="space-y-4">
              {recentTransactions.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between border-b border-neutral-100 pb-4 last:border-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      tx.type === 'earned' ? 'bg-emerald-50 text-emerald-600' :
                      tx.type === 'spent' ? 'bg-rose-50 text-rose-600' :
                      'bg-amber-50 text-amber-600'
                    }`}>
                      {tx.type === 'earned' ? '+' : tx.type === 'spent' ? '-' : '+'}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-neutral-900">{tx.description}</div>
                      <div className="text-xs text-neutral-500">{new Date(tx.date).toLocaleDateString()}</div>
                    </div>
                  </div>
                  <div className={`font-semibold ${
                    tx.type === 'earned' || tx.type === 'ad' ? 'text-emerald-600' : 'text-rose-600'
                  }`}>
                    {tx.type === 'spent' ? '' : '+'}{tx.amount}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-neutral-500 text-center py-4">No recent activity.</p>
          )}
        </div>

        <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-8 rounded-3xl shadow-sm text-white flex flex-col justify-center relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>
          <h2 className="text-2xl font-bold mb-2 relative z-10">Ready to learn?</h2>
          <p className="text-indigo-100 mb-8 relative z-10 max-w-sm">
            Browse our directory of student mentors and find someone who can help you reach your goals.
          </p>
          <Link to="/browse" className="inline-flex items-center justify-center gap-2 bg-white text-indigo-600 px-6 py-3 rounded-xl font-semibold hover:bg-indigo-50 transition-colors w-max relative z-10">
            <Users className="w-5 h-5" /> Browse Peers
          </Link>
        </div>
      </div>
    </div>
  );
};
