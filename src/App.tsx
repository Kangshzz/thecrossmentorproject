import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { Browse } from './pages/Browse';
import { PeerProfile } from './pages/PeerProfile';
import { Contact } from './pages/Contact';
import { Sessions } from './pages/Sessions';
import { History } from './pages/History';
import { EarnCoins } from './pages/EarnCoins';
import { Profile } from './pages/Profile';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Landing />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="browse" element={<Browse />} />
            <Route path="peer/:id" element={<PeerProfile />} />
            <Route path="contact/:id" element={<Contact />} />
            <Route path="sessions" element={<Sessions />} />
            <Route path="history" element={<History />} />
            <Route path="earn-coins" element={<EarnCoins />} />
            <Route path="profile" element={<Profile />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
