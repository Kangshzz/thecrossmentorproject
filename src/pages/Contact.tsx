import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Mail, ArrowLeft, Send, AlertCircle } from 'lucide-react';

export const Contact: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { users, currentUser } = useAppContext();
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const peer = users.find((u) => u.id === id);

  if (!peer || !currentUser) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-neutral-900">User not found</h2>
        <button onClick={() => navigate('/browse')} className="mt-4 text-indigo-600 hover:text-indigo-700">
          Back to Browse
        </button>
      </div>
    );
  }

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send an email or internal message
    setTimeout(() => setSent(true), 500);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-1" /> Back to Profile
      </button>

      <div className="bg-white rounded-3xl shadow-sm border border-neutral-100 overflow-hidden">
        <div className="p-8 border-b border-neutral-100 bg-neutral-50">
          <h1 className="text-2xl font-bold text-neutral-900 mb-2">Contact {peer.name}</h1>
          <p className="text-neutral-600">
            Send a message to propose a mentoring session. Remember, you'll need to arrange the meeting details (time, platform) together.
          </p>
        </div>

        <div className="p-8">
          {sent ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Send className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-neutral-900 mb-2">Message Sent!</h2>
              <p className="text-neutral-600 mb-8 max-w-md mx-auto">
                Your message has been sent to {peer.name}'s university email ({peer.email}). They will reply to you directly.
              </p>
              <button
                onClick={() => navigate('/dashboard')}
                className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium shadow-sm hover:bg-indigo-700 transition-colors"
              >
                Return to Dashboard
              </button>
            </div>
          ) : (
            <form onSubmit={handleSend} className="space-y-6">
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex gap-3 text-amber-800 text-sm">
                <AlertCircle className="w-5 h-5 shrink-0 text-amber-500" />
                <p>
                  <strong>Important:</strong> Cross-Mentor does not schedule meetings. Use this form to introduce yourself and suggest a few times you're available to meet via Zoom, Google Meet, or in person.
                </p>
              </div>

              <div>
                <label htmlFor="topic" className="block text-sm font-medium text-neutral-700 mb-1">
                  Topic you need help with
                </label>
                <select
                  id="topic"
                  required
                  className="block w-full px-4 py-3 border border-neutral-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors appearance-none"
                >
                  <option value="">Select a topic...</option>
                  {peer.topics.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-1">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={6}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={`Hi ${peer.name.split(' ')[0]},\n\nI saw your profile on Cross-Mentor and I'm looking for help with...`}
                  className="block w-full px-4 py-3 border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors resize-none"
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full flex justify-center items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium shadow-sm hover:bg-indigo-700 transition-colors"
                >
                  <Mail className="w-5 h-5" /> Send Message
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
