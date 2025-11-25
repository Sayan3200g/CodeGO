
import React from 'react';
import { useUser } from '../context/UserContext';
import { Star, Target, Zap, Trophy, CheckCircle, Shield, Code, Globe, Book } from 'lucide-react';
import { motion } from 'framer-motion';

export const Quests: React.FC = () => {
  const { progress } = useUser();

  const dailyQuests = [
    { id: 1, title: 'Earn 50 XP', target: 50, current: progress.xp, reward: 10, icon: <Zap size={20} /> },
    { id: 2, title: 'Complete 3 Levels', target: 3, current: progress.completedLevels.length % 3 === 0 && progress.completedLevels.length > 0 ? 3 : progress.completedLevels.length % 3, reward: 20, icon: <CheckCircle size={20} /> },
    { id: 3, title: 'Perfect Streak', description: 'Finish a lesson with 5 hearts', target: 1, current: progress.hearts === 5 ? 1 : 0, reward: 15, icon: <Star size={20} /> },
    { id: 4, title: 'Explorer', description: 'Try a new language track', target: 1, current: 0, reward: 30, icon: <Globe size={20} /> },
  ];

  const achievements = [
    { id: 'ach1', title: 'First Steps', description: 'Complete your first lesson', icon: '🎯', completed: progress.completedLevels.length >= 1 },
    { id: 'ach2', title: 'On Fire', description: 'Reach a 3-day streak', icon: '🔥', completed: progress.streak >= 3 },
    { id: 'ach3', title: 'Scholar', description: 'Earn 500 XP', icon: '🎓', completed: progress.xp >= 500 },
    { id: 'ach4', title: 'Dedicated', description: 'Complete 50 Lessons', icon: '🏋️', completed: progress.completedLevels.length >= 50 },
    { id: 'ach5', title: 'Polyglot', description: 'Learn logic in 3 languages', icon: '🌍', completed: false }, 
    { id: 'ach6', title: 'Master', description: 'Complete 100 Units', icon: '👑', completed: progress.completedLevels.length >= 300 },
    { id: 'ach7', title: 'Legend', description: 'Earn 10,000 XP', icon: '🏆', completed: progress.xp >= 10000 },
    { id: 'ach8', title: 'Library', description: 'Unlock all tracks', icon: '📚', completed: false },
  ];

  return (
    <div className="p-6 max-w-4xl mx-auto pb-24">
      <div className="flex items-center gap-4 mb-8">
          <div className="bg-yellow-100 dark:bg-yellow-900/30 p-3 rounded-2xl text-yellow-600 dark:text-yellow-400">
             <Trophy size={40} />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-gray-800 dark:text-white">Quests & Achievements</h1>
            <p className="text-gray-500 dark:text-gray-400">Complete goals to earn gems and XP!</p>
          </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Daily Quests */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 mb-4">
             <Target className="text-orange-500" size={28} />
             <h2 className="text-2xl font-bold text-gray-700 dark:text-gray-200">Daily Quests</h2>
          </div>
          
          {dailyQuests.map(quest => {
             const progressPercent = Math.min(100, (quest.current / quest.target) * 100);
             const isDone = progressPercent >= 100;

             return (
               <div key={quest.id} className="bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-2xl p-4 flex items-center gap-4 shadow-sm relative overflow-hidden transition-colors duration-200">
                  <div className={`p-3 rounded-xl z-10 ${isDone ? 'bg-green-100 text-green-500' : 'bg-orange-100 text-orange-500 dark:bg-orange-900/30'}`}>
                    {quest.icon}
                  </div>
                  <div className="flex-1 z-10">
                     <div className="flex justify-between items-center mb-1">
                        <div>
                            <h3 className="font-bold text-gray-700 dark:text-gray-200">{quest.title}</h3>
                            {quest.description && <p className="text-xs text-gray-400 dark:text-gray-500">{quest.description}</p>}
                        </div>
                        <span className="text-sm font-bold text-yellow-500 flex items-center gap-1 bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 rounded-lg">
                            +{quest.reward} 💎
                        </span>
                     </div>
                     <div className="h-3 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden mt-2">
                        <motion.div 
                            className="h-full bg-orange-500 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${progressPercent}%` }}
                        />
                     </div>
                  </div>
               </div>
             )
          })}
        </div>

        {/* Achievements */}
        <div className="space-y-6">
           <div className="flex items-center gap-3 mb-4">
             <Shield className="text-blue-500" size={28} />
             <h2 className="text-2xl font-bold text-gray-700 dark:text-gray-200">Lifetime Achievements</h2>
          </div>

          <div className="grid grid-cols-1 gap-4">
              {achievements.map(ach => (
                  <div key={ach.id} className={`border-2 rounded-2xl p-4 flex items-center gap-4 transition-all ${
                      ach.completed 
                        ? 'bg-yellow-50 border-yellow-400 dark:bg-yellow-900/20 dark:border-yellow-700 shadow-md scale-[1.02]' 
                        : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 grayscale opacity-70'
                  }`}>
                      <div className="text-4xl filter drop-shadow-sm">{ach.icon}</div>
                      <div>
                          <h3 className={`font-bold ${ach.completed ? 'text-yellow-800 dark:text-yellow-400' : 'text-gray-500 dark:text-gray-500'}`}>{ach.title}</h3>
                          <p className="text-sm text-gray-400 dark:text-gray-600">{ach.description}</p>
                      </div>
                      {ach.completed && <CheckCircle className="ml-auto text-yellow-500" />}
                  </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};
