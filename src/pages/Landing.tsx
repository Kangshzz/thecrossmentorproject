import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Users, Coins, Target } from 'lucide-react';

export const Landing: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-white py-20 lg:py-32 overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-50 via-white to-white opacity-70"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-indigo-50 text-indigo-700 text-sm font-semibold mb-6 border border-indigo-100">
              FTU2 Pilot Project
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-neutral-900 tracking-tight mb-8 leading-tight">
              Learn together.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
                Grow together.
              </span>
            </h1>
            <p className="text-xl text-neutral-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              A student-led, non-monetary, peer-to-peer mentoring system. Share your strengths, get help where you need it, and earn virtual coins.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/register"
                className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white rounded-full font-semibold text-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 flex items-center justify-center gap-2"
              >
                Join the Pilot <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/login"
                className="w-full sm:w-auto px-8 py-4 bg-white text-neutral-700 border border-neutral-200 rounded-full font-semibold text-lg hover:bg-neutral-50 transition-all flex items-center justify-center"
              >
                Log in
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-neutral-50 py-20 border-t border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-neutral-900 mb-4">How it works</h2>
            <p className="text-neutral-600 max-w-2xl mx-auto">
              Cross-Mentor is designed to be simple, lightweight, and driven entirely by students.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-neutral-100">
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <Users className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-3">Connect Directly</h3>
              <p className="text-neutral-600 leading-relaxed">
                Browse peer profiles by topic. Find someone who excels in an area you want to improve, and contact them directly to arrange a session.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-neutral-100">
              <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-6">
                <Coins className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-3">Coin-Based Exchange</h3>
              <p className="text-neutral-600 leading-relaxed">
                Earn coins by mentoring others or watching ads. Spend coins when you receive mentoring. A fair, non-monetary way to balance give and take.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-neutral-100">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-3">Self-Organized</h3>
              <p className="text-neutral-600 leading-relaxed">
                No complex scheduling. You and your peer decide when and how to meet (Zoom, campus library, etc.). Just confirm the session here afterward.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Topics Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-neutral-900 mb-10">Topics covered</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {['Academic Subjects', 'Study Skills', 'Competitions', 'Student Life', 'Personal Development', 'Early Career Guidance'].map((topic) => (
              <span key={topic} className="px-6 py-3 bg-neutral-100 text-neutral-800 rounded-full font-medium border border-neutral-200">
                {topic}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
