import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Coins, ArrowUpRight, ArrowDownLeft, PlayCircle } from 'lucide-react';

export const History: React.FC = () => {
  const { currentUser, transactions } = useAppContext();

  if (!currentUser) return null;

  const myTransactions = transactions
    .filter((t) => t.userId === currentUser.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-neutral-900 tracking-tight">Coin History</h1>
        <p className="text-neutral-500 mt-1">Track your earnings and spending.</p>
      </header>

      <div className="bg-white rounded-3xl shadow-sm border border-neutral-100 overflow-hidden">
        <div className="p-6 border-b border-neutral-100 flex items-center justify-between bg-neutral-50">
          <div>
            <h2 className="text-lg font-semibold text-neutral-900">Current Balance</h2>
            <p className="text-sm text-neutral-500">Available Cross-Mentor Coins</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-amber-50 text-amber-500 rounded-2xl flex items-center justify-center">
              <Coins className="w-6 h-6" />
            </div>
            <span className="text-4xl font-bold text-neutral-900">{currentUser.coins}</span>
          </div>
        </div>

        <div className="p-0">
          {myTransactions.length > 0 ? (
            <div className="divide-y divide-neutral-100">
              {myTransactions.map((tx) => (
                <div key={tx.id} className="p-6 flex items-center justify-between hover:bg-neutral-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                      tx.type === 'earned' ? 'bg-emerald-50 text-emerald-600' :
                      tx.type === 'spent' ? 'bg-rose-50 text-rose-600' :
                      'bg-amber-50 text-amber-600'
                    }`}>
                      {tx.type === 'earned' ? <ArrowUpRight className="w-6 h-6" /> :
                       tx.type === 'spent' ? <ArrowDownLeft className="w-6 h-6" /> :
                       <PlayCircle className="w-6 h-6" />}
                    </div>
                    <div>
                      <div className="font-semibold text-neutral-900">{tx.description}</div>
                      <div className="text-sm text-neutral-500">
                        {new Date(tx.date).toLocaleDateString()} at {new Date(tx.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </div>
                  <div className={`text-xl font-bold ${
                    tx.type === 'earned' || tx.type === 'ad' ? 'text-emerald-600' : 'text-rose-600'
                  }`}>
                    {tx.type === 'spent' ? '' : '+'}{tx.amount}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <History className="mx-auto h-12 w-12 text-neutral-300 mb-4" />
              <h3 className="text-lg font-medium text-neutral-900">No transactions yet</h3>
              <p className="mt-1 text-sm text-neutral-500">Earn coins by mentoring or watching ads.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
