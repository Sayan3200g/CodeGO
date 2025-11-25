import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { LessonView } from './pages/LessonView';
import { Quests } from './pages/Quests';
import { Settings } from './pages/Settings';
import { Login } from './pages/Login';
import { Landing } from './pages/Landing';

const App: React.FC = () => {
  return (
    <UserProvider>
      <Router>
        <Routes>
          {/* Landing Page */}
          <Route path="/" element={<Landing />} />

          {/* Lesson View takes over whole screen, no layout wrapper */}
          <Route path="/lesson/:levelId" element={<LessonView />} />
          
          {/* Login Page */}
          <Route path="/login" element={<Login />} />
          
          {/* Main App Routes wrapped in Layout */}
          <Route path="/learn" element={<Layout><Home /></Layout>} />
          <Route path="/quests" element={<Layout><Quests /></Layout>} />
          <Route path="/settings" element={<Layout><Settings /></Layout>} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </UserProvider>
  );
};

export default App;