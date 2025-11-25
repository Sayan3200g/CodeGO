
import React, { useState } from 'react';
import { useUser } from '../context/UserContext';
import { Home, BookOpen, Trophy, Settings, Flame, LogIn } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { TRACKS } from '../constants';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { progress, user } = useUser();
  const location = useLocation();
  const [imageError, setImageError] = useState(false);

  // Don't show nav on lesson page to focus user
  const isLessonPage = location.pathname.includes('/lesson/');

  const isActive = (path: string) => location.pathname === path 
    ? 'bg-blue-50 text-blue-500 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800' 
    : 'text-gray-500 hover:bg-gray-100 border-transparent dark:text-gray-400 dark:hover:bg-gray-800';
    
  const isActiveMobile = (path: string) => location.pathname === path 
    ? 'text-blue-500 dark:text-blue-400' 
    : 'text-gray-400 hover:text-blue-400 dark:text-gray-500 dark:hover:text-blue-400';
    
  // Find current track for logo display
  const currentTrack = TRACKS.find(t => t.id === progress.currentTrackId);

  // Reset image error state when track changes
  React.useEffect(() => {
    setImageError(false);
  }, [progress.currentTrackId]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col md:flex-row max-w-7xl mx-auto shadow-xl overflow-hidden transition-colors duration-200">
      
      {/* Sidebar (Desktop) / Topbar (Mobile - Stats only) */}
      {!isLessonPage && (
        <header className="md:w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 md:flex flex-col hidden p-6 z-10 transition-colors duration-200">
            <div className="mb-8">
                <h1 className="text-3xl font-extrabold text-green-500 tracking-tighter">codeGO</h1>
            </div>
            
            <nav className="flex-1 space-y-2">
                <Link to="/learn" className={`flex items-center gap-4 px-4 py-3 font-bold uppercase text-sm rounded-xl border-2 transition-colors ${isActive('/learn')}`}>
                    <Home size={24} /> Learn
                </Link>
                <div className={`flex items-center gap-4 px-4 py-3 font-bold uppercase text-sm rounded-xl border-2 border-transparent transition-colors text-gray-400 dark:text-gray-600 cursor-not-allowed`}>
                    <Trophy size={24} /> Leaderboard
                </div>
                <Link to="/quests" className={`flex items-center gap-4 px-4 py-3 font-bold uppercase text-sm rounded-xl border-2 transition-colors ${isActive('/quests')}`}>
                    <BookOpen size={24} /> Quests
                </Link>
                 <Link to="/settings" className={`flex items-center gap-4 px-4 py-3 font-bold uppercase text-sm rounded-xl border-2 transition-colors ${isActive('/settings')}`}>
                    <Settings size={24} /> Settings
                </Link>

                {!user && (
                  <Link to="/login" className={`flex items-center gap-4 px-4 py-3 font-bold uppercase text-sm rounded-xl border-2 transition-colors mt-8 text-blue-500 border-blue-100 hover:bg-blue-50 dark:border-blue-900 dark:hover:bg-blue-900/20`}>
                      <LogIn size={24} /> Log In
                  </Link>
                )}
            </nav>
        </header>
      )}

      {/* Main Content Area */}
      <main className="flex-1 relative flex flex-col h-screen md:h-auto overflow-y-auto bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
        {/* Mobile Header (Stats) */}
        {!isLessonPage && (
            <div className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 p-4 flex justify-between items-center sticky top-0 z-20 md:bg-transparent md:border-b-0 md:absolute md:top-4 md:right-4 md:w-auto md:justify-end md:gap-4 transition-colors duration-200">
               {/* Mobile Logo */}
               <span className="md:hidden font-extrabold text-green-500 text-xl">codeGO</span>

               <div className="flex items-center gap-4">
                    {/* Language Flag */}
                    <div className="hidden md:flex items-center justify-center w-8 h-8 rounded bg-gray-200 dark:bg-gray-700 dark:text-gray-200 text-xl overflow-hidden p-1">
                        {currentTrack?.logo && !imageError ? (
                            <img 
                                src={currentTrack.logo} 
                                alt={currentTrack.title} 
                                className="w-full h-full object-contain"
                                onError={() => setImageError(true)} 
                            />
                        ) : (
                            <span>{currentTrack?.icon || '🎓'}</span>
                        )}
                    </div>

                    {/* Streak */}
                    <div className="flex items-center gap-2 text-orange-500 font-bold">
                        <Flame size={20} fill="currentColor" />
                        <span>{progress.streak}</span>
                    </div>

                    {/* XP / Gems */}
                    <div className="flex items-center gap-2 text-blue-500 font-bold">
                        <div className="w-5 h-5 rounded-full border-2 border-current flex items-center justify-center text-xs">💎</div>
                        <span>{progress.xp}</span>
                    </div>
               </div>
            </div>
        )}

        <div className="flex-1 pb-24 md:pb-0">
            {children}
        </div>

        {/* Mobile Bottom Navigation */}
        {!isLessonPage && (
            <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 flex justify-around p-4 pb-6 z-30 transition-colors duration-200">
                <Link to="/learn" className={`flex flex-col items-center gap-1 ${isActiveMobile('/learn')}`}>
                    <Home size={24} />
                </Link>
                <Link to="/quests" className={`flex flex-col items-center gap-1 ${isActiveMobile('/quests')}`}>
                    <BookOpen size={24} />
                </Link>
                 <Link to="/settings" className={`flex flex-col items-center gap-1 ${isActiveMobile('/settings')}`}>
                    <Settings size={24} />
                </Link>
                {!user && (
                  <Link to="/login" className={`flex flex-col items-center gap-1 ${isActiveMobile('/login')}`}>
                      <LogIn size={24} />
                  </Link>
                )}
            </div>
        )}
      </main>
    </div>
  );
};
