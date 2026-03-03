import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { PlayCircle, Coins, CheckCircle, Loader2 } from 'lucide-react';

export const EarnCoins: React.FC = () => {
  const { currentUser, earnCoinsFromAd } = useAppContext();
  const [watching, setWatching] = useState(false);
  const [earned, setEarned] = useState(false);

  if (!currentUser) return null;

  const handleWatchAd = () => {
    setWatching(true);
    setEarned(false);
    
    // Simulate watching an ad for 3 seconds
    setTimeout(() => {
      setWatching(false);
      setEarned(true);
      earnCoinsFromAd();
    }, 3000);
  };

  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      <header className="text-center">
        <div className="w-16 h-16 bg-amber-50 text-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Coins className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold text-neutral-900 tracking-tight">Earn Coins</h1>
        <p className="text-neutral-500 mt-2 max-w-md mx-auto">
          Need coins to request a mentoring session? Watch a short advertisement to earn 10 coins instantly.
        </p>
      </header>

      <div className="bg-white rounded-3xl shadow-sm border border-neutral-100 overflow-hidden text-center p-8">
        {watching ? (
          <div className="py-12 flex flex-col items-center justify-center">
            <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mb-4" />
            <h2 className="text-xl font-bold text-neutral-900 mb-2">Watching Advertisement...</h2>
            <p className="text-neutral-500">Please do not close this page.</p>
          </div>
        ) : earned ? (
          <div className="py-12 flex flex-col items-center justify-center">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-neutral-900 mb-2">You earned 10 coins!</h2>
            <p className="text-neutral-600 mb-8">
              Your new balance is {currentUser.coins} coins.
            </p>
            <button
              onClick={() => setEarned(false)}
              className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium shadow-sm hover:bg-indigo-700 transition-colors"
            >
              Watch Another Ad
            </button>
          </div>
        ) : (
          <div className="py-8">
            <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-8 mb-8 aspect-video flex items-center justify-center relative overflow-hidden group cursor-pointer" onClick={handleWatchAd}>
              <div className="absolute inset-0 bg-black/5 group-hover:bg-black/10 transition-colors"></div>
              <PlayCircle className="w-16 h-16 text-indigo-600 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
            </div>
            
            <button
              onClick={handleWatchAd}
              className="w-full flex justify-center items-center gap-2 px-6 py-4 bg-indigo-600 text-white rounded-xl font-bold text-lg shadow-sm hover:bg-indigo-700 transition-colors"
            >
              <PlayCircle className="w-6 h-6" /> Watch Ad for 10 Coins
            </button>
            <p className="text-xs text-neutral-400 mt-4">
              This is a placeholder for an actual ad network integration.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
