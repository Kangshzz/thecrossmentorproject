import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { User, Save, Plus, X } from 'lucide-react';

export const Profile: React.FC = () => {
  const { currentUser, updateProfile } = useAppContext();
  const [isEditing, setIsEditing] = useState(false);
  const [description, setDescription] = useState(currentUser?.description || '');
  const [experience, setExperience] = useState(currentUser?.experience || '');
  const [topics, setTopics] = useState<string[]>(currentUser?.topics || []);
  const [newTopic, setNewTopic] = useState('');

  if (!currentUser) return null;

  const handleSave = () => {
    updateProfile({ description, experience, topics });
    setIsEditing(false);
  };

  const addTopic = () => {
    if (newTopic.trim() && !topics.includes(newTopic.trim())) {
      setTopics([...topics, newTopic.trim()]);
      setNewTopic('');
    }
  };

  const removeTopic = (topicToRemove: string) => {
    setTopics(topics.filter(t => t !== topicToRemove));
  };

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 tracking-tight">My Profile</h1>
          <p className="text-neutral-500 mt-1">Manage your public information and mentoring topics.</p>
        </div>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-xl font-medium hover:bg-indigo-100 transition-colors"
          >
            Edit Profile
          </button>
        )}
      </header>

      <div className="bg-white rounded-3xl shadow-sm border border-neutral-100 overflow-hidden">
        <div className="p-8 border-b border-neutral-100 flex items-center gap-6 bg-neutral-50">
          <div className="w-24 h-24 bg-indigo-100 text-indigo-700 rounded-2xl flex items-center justify-center font-bold text-4xl shadow-sm">
            {currentUser.name.charAt(0)}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-neutral-900">{currentUser.name}</h2>
            <p className="text-neutral-500">{currentUser.email}</p>
            <div className="mt-2 inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-indigo-100 text-indigo-800">
              {currentUser.role === 'both' ? 'Mentor & Mentee' : currentUser.role === 'mentor' ? 'Mentor' : 'Mentee'}
            </div>
          </div>
        </div>

        <div className="p-8 space-y-8">
          {isEditing ? (
            <>
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-neutral-700 mb-1">
                  Short Self-Description
                </label>
                <textarea
                  id="description"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="block w-full px-4 py-3 border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors resize-none"
                />
              </div>

              <div>
                <label htmlFor="experience" className="block text-sm font-medium text-neutral-700 mb-1">
                  Experience Background
                </label>
                <textarea
                  id="experience"
                  rows={3}
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="block w-full px-4 py-3 border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Mentoring Topics
                </label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {topics.map(topic => (
                    <span key={topic} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium bg-indigo-50 text-indigo-700 border border-indigo-100">
                      {topic}
                      <button onClick={() => removeTopic(topic)} className="text-indigo-400 hover:text-indigo-600">
                        <X className="w-4 h-4" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newTopic}
                    onChange={(e) => setNewTopic(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addTopic()}
                    placeholder="Add a topic (e.g., Calculus, Resume Writing)"
                    className="flex-1 px-4 py-2 border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                  />
                  <button
                    onClick={addTopic}
                    className="px-4 py-2 bg-neutral-100 text-neutral-700 rounded-xl font-medium hover:bg-neutral-200 transition-colors flex items-center gap-1"
                  >
                    <Plus className="w-4 h-4" /> Add
                  </button>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-neutral-100">
                <button
                  onClick={handleSave}
                  className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-medium shadow-sm hover:bg-indigo-700 transition-colors flex items-center gap-2"
                >
                  <Save className="w-4 h-4" /> Save Changes
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-6 py-2.5 bg-white text-neutral-700 border border-neutral-300 rounded-xl font-medium shadow-sm hover:bg-neutral-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </>
          ) : (
            <>
              <section>
                <h3 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-2">About Me</h3>
                <p className="text-neutral-900 leading-relaxed">{currentUser.description || 'No description provided.'}</p>
              </section>

              <section>
                <h3 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-2">Experience</h3>
                <p className="text-neutral-900 leading-relaxed">{currentUser.experience || 'No experience listed.'}</p>
              </section>

              <section>
                <h3 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-3">Topics</h3>
                <div className="flex flex-wrap gap-2">
                  {currentUser.topics.length > 0 ? (
                    currentUser.topics.map((topic) => (
                      <span
                        key={topic}
                        className="px-4 py-2 bg-neutral-100 text-neutral-800 rounded-xl font-medium text-sm border border-neutral-200"
                      >
                        {topic}
                      </span>
                    ))
                  ) : (
                    <span className="text-neutral-500 italic">No topics listed.</span>
                  )}
                </div>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
