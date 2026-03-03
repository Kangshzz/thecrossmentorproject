import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Search, Filter, User, BookOpen, Star } from 'lucide-react';

export const Browse: React.FC = () => {
  const { users, currentUser } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string>('All');

  if (!currentUser) return null;

  // Get all unique topics
  const allTopics = Array.from(
    new Set(users.flatMap((u) => u.topics))
  ).sort();

  const filteredUsers = users.filter((u) => {
    if (u.id === currentUser.id) return false; // Don't show self
    if (u.role === 'mentee') return false; // Only show mentors or 'both'
    
    const matchesSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          u.topics.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesTopic = selectedTopic === 'All' || u.topics.includes(selectedTopic);
    
    return matchesSearch && matchesTopic;
  });

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-neutral-900 tracking-tight">Find a Mentor</h1>
        <p className="text-neutral-500 mt-1">Browse peers who can help you with your goals.</p>
      </header>

      {/* Filters */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-neutral-200 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-neutral-400" />
          </div>
          <input
            type="text"
            placeholder="Search by name or topic..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-10 pr-3 py-2.5 border border-neutral-300 rounded-xl leading-5 bg-white placeholder-neutral-500 focus:outline-none focus:placeholder-neutral-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors"
          />
        </div>
        
        <div className="relative md:w-64">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Filter className="h-5 w-5 text-neutral-400" />
          </div>
          <select
            value={selectedTopic}
            onChange={(e) => setSelectedTopic(e.target.value)}
            className="block w-full pl-10 pr-10 py-2.5 border border-neutral-300 rounded-xl leading-5 bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors appearance-none"
          >
            <option value="All">All Topics</option>
            {allTopics.map(topic => (
              <option key={topic} value={topic}>{topic}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Results */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <div key={user.id} className="bg-white rounded-3xl shadow-sm border border-neutral-100 overflow-hidden flex flex-col hover:shadow-md transition-shadow">
              <div className="p-6 flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-indigo-100 text-indigo-700 rounded-2xl flex items-center justify-center font-bold text-xl">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-neutral-900">{user.name}</h3>
                      <p className="text-xs text-neutral-500 font-medium">{user.role === 'both' ? 'Mentor & Mentee' : 'Mentor'}</p>
                    </div>
                  </div>
                </div>
                
                <p className="text-sm text-neutral-600 mb-4 line-clamp-2">
                  {user.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {user.topics.slice(0, 3).map(topic => (
                    <span key={topic} className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-neutral-100 text-neutral-800">
                      {topic}
                    </span>
                  ))}
                  {user.topics.length > 3 && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-neutral-100 text-neutral-500">
                      +{user.topics.length - 3} more
                    </span>
                  )}
                </div>
              </div>
              
              <div className="p-4 bg-neutral-50 border-t border-neutral-100 mt-auto">
                <Link
                  to={`/peer/${user.id}`}
                  className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
                >
                  View Profile
                </Link>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center bg-white rounded-3xl border border-neutral-100 border-dashed">
            <User className="mx-auto h-12 w-12 text-neutral-300 mb-4" />
            <h3 className="text-lg font-medium text-neutral-900">No mentors found</h3>
            <p className="mt-1 text-sm text-neutral-500">Try adjusting your search or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};
