import React, { useState, useEffect } from 'react';
import Button from '../components/Button';
import { useUser } from '../context/UserContext';
import { Trash2, Volume2, Moon, Globe, Bell, Shield, LogOut, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Settings: React.FC = () => {
  const { progress, user, logout } = useUser();
  const navigate = useNavigate();
  
  // Load sound setting from localStorage (default true)
  const [soundEnabled, setSoundEnabled] = useState(() => {
    return localStorage.getItem('codinglearn_sound') !== 'false';
  });

  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
        return localStorage.getItem('theme') === 'dark' || 
               (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });
  
  const [notifications, setNotifications] = useState(true);

  // Persist Sound Setting
  useEffect(() => {
    localStorage.setItem('codinglearn_sound', soundEnabled.toString());
  }, [soundEnabled]);

  // Apply dark mode class to html element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const handleReset = () => {
    if (window.confirm("Are you sure? This will delete all your progress, XP, and streak.")) {
        localStorage.removeItem('codinglearn_progress');
        window.location.reload();
    }
  };

  const handleLogout = async () => {
      await logout();
      navigate('/login');
  };

  const Toggle = ({ active, onToggle }: { active: boolean, onToggle: () => void }) => (
      <div 
        onClick={onToggle}
        className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${active ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'}`}
      >
          <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-md transition-all ${active ? 'right-1' : 'left-1'}`}></div>
      </div>
  );

  return (
    <div className="p-6 max-w-2xl mx-auto pb-20">
       <h1 className="text-3xl font-extrabold text-gray-800 dark:text-white mb-8">Settings</h1>

       <div className="space-y-6">
           {/* Account Section */}
           <section className="bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-sm transition-colors duration-200">
                <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200 mb-6 border-b dark:border-gray-700 pb-2">Account Details</h2>
                
                <div className="space-y-4">
                    {user ? (
                         <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl transition-colors duration-200 border-2 border-blue-100 dark:border-blue-900">
                             <div className="flex items-center gap-3">
                                 <User className="text-blue-500 dark:text-blue-400" />
                                 <div>
                                    <p className="font-bold text-gray-700 dark:text-gray-300 text-sm">Signed in as</p>
                                    <p className="text-blue-600 dark:text-blue-300 font-bold">{user.email}</p>
                                 </div>
                             </div>
                             <button onClick={handleLogout} className="text-red-500 font-bold text-sm hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors">
                                 LOG OUT
                             </button>
                         </div>
                    ) : (
                        <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-xl transition-colors duration-200">
                            <p className="text-gray-500 dark:text-gray-400 font-bold">Guest User</p>
                            <Button variant="primary" onClick={() => navigate('/login')} className="py-1 px-4 text-sm">
                                LOG IN
                            </Button>
                        </div>
                    )}

                    <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-xl transition-colors duration-200">
                         <div className="flex items-center gap-3">
                             <Globe className="text-gray-400 dark:text-gray-400" />
                             <div>
                                <p className="font-bold text-gray-700 dark:text-gray-300 text-sm">Active Course</p>
                                <p className="text-blue-500 dark:text-blue-400 font-bold capitalize">{progress.currentTrackId || 'None Selected'}</p>
                             </div>
                         </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-xl transition-colors duration-200">
                         <div className="flex items-center gap-3">
                             <Shield className="text-gray-400 dark:text-gray-400" />
                             <div>
                                <p className="font-bold text-gray-700 dark:text-gray-300 text-sm">Total XP</p>
                                <p className="text-green-500 dark:text-green-400 font-bold">{progress.xp} XP</p>
                             </div>
                         </div>
                    </div>
                </div>
           </section>

           {/* Preferences Section */}
           <section className="bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-sm transition-colors duration-200">
               <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200 mb-6 border-b dark:border-gray-700 pb-2">Preferences</h2>
               
               <div className="space-y-6">
                   <div className="flex justify-between items-center">
                       <div className="flex items-center gap-3">
                           <Volume2 className="text-blue-500" />
                           <span className="font-bold text-gray-600 dark:text-gray-300">Sound Effects</span>
                       </div>
                       <Toggle active={soundEnabled} onToggle={() => setSoundEnabled(!soundEnabled)} />
                   </div>

                   <div className="flex justify-between items-center">
                       <div className="flex items-center gap-3">
                           <Moon className="text-purple-500" />
                           <span className="font-bold text-gray-600 dark:text-gray-300">Dark Mode</span>
                       </div>
                       <Toggle active={darkMode} onToggle={() => setDarkMode(!darkMode)} />
                   </div>

                   <div className="flex justify-between items-center">
                       <div className="flex items-center gap-3">
                           <Bell className="text-orange-500" />
                           <span className="font-bold text-gray-600 dark:text-gray-300">Daily Reminders</span>
                       </div>
                       <Toggle active={notifications} onToggle={() => setNotifications(!notifications)} />
                   </div>
               </div>
           </section>

           {/* Danger Zone */}
           <section className="bg-red-50 dark:bg-red-900/20 border-2 border-red-100 dark:border-red-900/50 rounded-2xl p-6 mt-8 transition-colors duration-200">
               <h2 className="text-xl font-bold text-red-600 dark:text-red-400 mb-4">Danger Zone</h2>
               <p className="text-red-400 dark:text-red-300 text-sm mb-4">Once you delete your progress, there is no going back. Please be certain.</p>
               
               <Button variant="danger" onClick={handleReset} className="flex items-center gap-2 w-full justify-center">
                   <Trash2 size={18} /> RESET ALL PROGRESS
               </Button>
           </section>
       </div>
    </div>
  );
};