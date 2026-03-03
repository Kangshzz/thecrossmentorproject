import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { ArrowLeft, MessageSquare, BookOpen, Award, Mail } from 'lucide-react';

export const PeerProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { users, currentUser } = useAppContext();
  const navigate = useNavigate();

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

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-1" /> Back
      </button>

      <div className="bg-white rounded-3xl shadow-sm border border-neutral-100 overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-indigo-500 to-violet-600"></div>
        <div className="px-8 pb-8">
          <div className="relative flex justify-between items-end -mt-12 mb-6">
            <div className="w-24 h-24 bg-white rounded-2xl p-1 shadow-md">
              <div className="w-full h-full bg-indigo-100 text-indigo-700 rounded-xl flex items-center justify-center font-bold text-3xl">
                {peer.name.charAt(0)}
              </div>
            </div>
            <Link
              to={`/contact/${peer.id}`}
              className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-medium shadow-sm hover:bg-indigo-700 transition-colors"
            >
              <MessageSquare className="w-4 h-4" /> Contact Peer
            </Link>
          </div>

          <div>
            <h1 className="text-3xl font-bold text-neutral-900">{peer.name}</h1>
            <p className="text-neutral-500 font-medium mt-1">
              {peer.role === 'both' ? 'Mentor & Mentee' : peer.role === 'mentor' ? 'Mentor' : 'Mentee'}
            </p>
          </div>

          <div className="mt-8 space-y-8">
            <section>
              <h2 className="text-lg font-bold text-neutral-900 flex items-center gap-2 mb-3">
                <BookOpen className="w-5 h-5 text-indigo-500" /> About Me
              </h2>
              <p className="text-neutral-600 leading-relaxed bg-neutral-50 p-4 rounded-2xl border border-neutral-100">
                {peer.description || 'No description provided.'}
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-neutral-900 flex items-center gap-2 mb-3">
                <Award className="w-5 h-5 text-amber-500" /> Experience
              </h2>
              <p className="text-neutral-600 leading-relaxed bg-neutral-50 p-4 rounded-2xl border border-neutral-100">
                {peer.experience || 'No experience listed.'}
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-neutral-900 mb-3">Topics I can help with</h2>
              <div className="flex flex-wrap gap-2">
                {peer.topics.length > 0 ? (
                  peer.topics.map((topic) => (
                    <span
                      key={topic}
                      className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-xl font-medium text-sm border border-indigo-100"
                    >
                      {topic}
                    </span>
                  ))
                ) : (
                  <span className="text-neutral-500 italic">No topics listed.</span>
                )}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
