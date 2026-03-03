import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { CheckCircle, Clock, Star, AlertCircle, CalendarCheck } from 'lucide-react';

export const Sessions: React.FC = () => {
  const { currentUser, sessions, users, confirmSession } = useAppContext();
  const [confirmingId, setConfirmingId] = useState<string | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  if (!currentUser) return null;

  const mySessions = sessions.filter(
    (s) => s.mentorId === currentUser.id || s.menteeId === currentUser.id
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (confirmingId) {
      confirmSession(confirmingId, { rating, comment });
      setConfirmingId(null);
      setRating(5);
      setComment('');
    }
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-neutral-900 tracking-tight">My Sessions</h1>
        <p className="text-neutral-500 mt-1">Manage your mentoring sessions and confirm completions.</p>
      </header>

      <div className="space-y-6">
        {mySessions.length > 0 ? (
          mySessions.map((session) => {
            const isMentor = session.mentorId === currentUser.id;
            const otherUser = users.find((u) => u.id === (isMentor ? session.menteeId : session.mentorId));
            const isPending = session.status === 'pending';

            return (
              <div key={session.id} className="bg-white rounded-3xl shadow-sm border border-neutral-100 overflow-hidden">
                <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                      isPending ? 'bg-amber-50 text-amber-500' : 'bg-emerald-50 text-emerald-500'
                    }`}>
                      {isPending ? <Clock className="w-6 h-6" /> : <CheckCircle className="w-6 h-6" />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`px-2.5 py-0.5 rounded-md text-xs font-medium ${
                          isMentor ? 'bg-indigo-50 text-indigo-700' : 'bg-violet-50 text-violet-700'
                        }`}>
                          {isMentor ? 'Mentoring' : 'Receiving'}
                        </span>
                        <span className={`px-2.5 py-0.5 rounded-md text-xs font-medium ${
                          isPending ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'
                        }`}>
                          {isPending ? 'Pending' : 'Completed'}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-neutral-900">{session.topic}</h3>
                      <p className="text-sm text-neutral-500">
                        with <span className="font-medium text-neutral-700">{otherUser?.name || 'Unknown User'}</span> • {new Date(session.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  {isPending && !isMentor && (
                    <button
                      onClick={() => setConfirmingId(session.id)}
                      className="w-full md:w-auto px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-medium shadow-sm hover:bg-indigo-700 transition-colors"
                    >
                      Confirm Completion
                    </button>
                  )}
                  
                  {isPending && isMentor && (
                    <div className="text-sm text-neutral-500 italic bg-neutral-50 px-4 py-2 rounded-xl border border-neutral-100">
                      Waiting for mentee to confirm
                    </div>
                  )}
                </div>

                {/* Feedback Form */}
                {confirmingId === session.id && (
                  <div className="p-6 bg-neutral-50 border-t border-neutral-100">
                    <form onSubmit={handleConfirm} className="space-y-4 max-w-xl">
                      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3 text-amber-800 text-sm mb-4">
                        <AlertCircle className="w-5 h-5 shrink-0 text-amber-500" />
                        <p>
                          Confirming this session will deduct <strong>30 coins</strong> from your balance and transfer them to your mentor.
                        </p>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-2">
                          Rate your session
                        </label>
                        <div className="flex gap-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setRating(star)}
                              className={`p-2 rounded-lg transition-colors ${
                                rating >= star ? 'text-amber-400' : 'text-neutral-300 hover:text-amber-200'
                              }`}
                            >
                              <Star className="w-8 h-8 fill-current" />
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="comment" className="block text-sm font-medium text-neutral-700 mb-1">
                          Short Feedback (optional)
                        </label>
                        <textarea
                          id="comment"
                          rows={3}
                          value={comment}
                          onChange={(e) => setComment(e.target.value)}
                          placeholder="How was the session? Was the mentor helpful?"
                          className="block w-full px-4 py-3 border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors resize-none"
                        />
                      </div>

                      <div className="flex gap-3 pt-2">
                        <button
                          type="submit"
                          className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-medium shadow-sm hover:bg-indigo-700 transition-colors"
                        >
                          Submit & Pay 30 Coins
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmingId(null)}
                          className="px-6 py-2.5 bg-white text-neutral-700 border border-neutral-300 rounded-xl font-medium shadow-sm hover:bg-neutral-50 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {/* Display Feedback */}
                {!isPending && session.feedback && (
                  <div className="p-6 bg-neutral-50 border-t border-neutral-100">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-4 h-4 ${i < session.feedback!.rating ? 'fill-current' : 'text-neutral-300'}`} />
                        ))}
                      </div>
                      <span className="text-sm font-medium text-neutral-700">Feedback</span>
                    </div>
                    <p className="text-sm text-neutral-600 italic">"{session.feedback.comment}"</p>
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="text-center py-12 bg-white rounded-3xl border border-neutral-100 border-dashed">
            <CalendarCheck className="mx-auto h-12 w-12 text-neutral-300 mb-4" />
            <h3 className="text-lg font-medium text-neutral-900">No sessions yet</h3>
            <p className="mt-1 text-sm text-neutral-500">When you arrange a session, it will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
};
