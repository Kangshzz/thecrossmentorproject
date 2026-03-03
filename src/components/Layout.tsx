import React from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Coins, LogOut, Menu, User, Users, Home, History, PlayCircle, CalendarCheck } from 'lucide-react';
import { motion } from 'motion/react';

export const Layout: React.FC = () => {
  const { currentUser, logout } = useAppContext();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-neutral-50 flex flex-col font-sans">
        <header className="bg-white border-b border-neutral-200 sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
                CM
              </div>
              <span className="text-xl font-bold text-neutral-900 tracking-tight">Cross-Mentor</span>
            </Link>
            <div className="flex items-center gap-4">
              <Link to="/login" className="text-sm font-medium text-neutral-600 hover:text-neutral-900">
                Log in
              </Link>
              <Link
                to="/register"
                className="text-sm font-medium bg-indigo-600 text-white px-4 py-2 rounded-full hover:bg-indigo-700 transition-colors"
              >
                Sign up
              </Link>
            </div>
          </div>
        </header>
        <main className="flex-1 flex flex-col">
          <Outlet />
        </main>
        <footer className="bg-neutral-900 text-neutral-400 py-8 text-center text-sm">
          <p className="mb-2">FTU2 Cross-Mentor Pilot Project</p>
          <p className="text-neutral-500 max-w-md mx-auto px-4">
            This is a pilot peer-to-peer mentoring platform. It does not replace professional academic or counseling services.
          </p>
        </footer>
      </div>
    );
  }

  const navItems = [
    { path: '/dashboard', icon: Home, label: 'Dashboard' },
    { path: '/browse', icon: Users, label: 'Browse Peers' },
    { path: '/sessions', icon: CalendarCheck, label: 'Sessions' },
    { path: '/history', icon: History, label: 'Coin History' },
    { path: '/earn-coins', icon: PlayCircle, label: 'Earn Coins' },
    { path: '/profile', icon: User, label: 'My Profile' },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col md:flex-row font-sans">
      {/* Mobile Header */}
      <header className="md:hidden bg-white border-b border-neutral-200 p-4 flex items-center justify-between sticky top-0 z-20">
        <Link to="/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
            CM
          </div>
          <span className="text-xl font-bold text-neutral-900 tracking-tight">Cross-Mentor</span>
        </Link>
        <button className="p-2 text-neutral-600">
          <Menu className="w-6 h-6" />
        </button>
      </header>

      {/* Sidebar */}
      <aside className="hidden md:flex w-64 flex-col bg-white border-r border-neutral-200 sticky top-0 h-screen">
        <div className="p-6 border-b border-neutral-100">
          <Link to="/dashboard" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-sm">
              CM
            </div>
            <span className="text-xl font-bold text-neutral-900 tracking-tight">Cross-Mentor</span>
          </Link>
        </div>

        <div className="p-4 flex-1 overflow-y-auto">
          <nav className="space-y-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
                  }`}
                >
                  <item.icon className={`w-5 h-5 ${isActive ? 'text-indigo-600' : 'text-neutral-400'}`} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-neutral-100">
          <div className="bg-neutral-50 rounded-2xl p-4 mb-4 border border-neutral-100">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Balance</span>
              <Coins className="w-4 h-4 text-amber-500" />
            </div>
            <div className="text-2xl font-bold text-neutral-900">{currentUser.coins}</div>
            <div className="text-xs text-neutral-500 mt-1">Cross-Mentor Coins</div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 w-full rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut className="w-5 h-5 text-red-500" />
            Log out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-5xl mx-auto">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <Outlet />
            </motion.div>
          </div>
        </div>
        <footer className="bg-neutral-50 border-t border-neutral-200 py-4 text-center text-xs text-neutral-500">
          <p>This is a pilot peer-to-peer mentoring platform. It does not replace professional academic or counseling services.</p>
        </footer>
      </main>
    </div>
  );
};
