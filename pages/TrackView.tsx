
import React from 'react';
import { useUser } from '../context/UserContext';
import { getUnitsForTrack } from '../constants';
import { Check, Star, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export const TrackView: React.FC = () => {
  const { progress } = useUser();
  const navigate = useNavigate();
  
  if (!progress.currentTrackId) {
    return <div className="p-10 text-center text-gray-500 dark:text-gray-400">Please select a track first.</div>;
  }

  const units = getUnitsForTrack(progress.currentTrackId);

  // Track colors based on type
  const getThemeColor = () => {
      switch(progress.currentTrackId) {
          case 'python': return 'blue';
          case 'javascript': return 'yellow';
          case 'html': return 'orange';
          case 'css': return 'pink';
          default: return 'green';
      }
  }

  const themeColor = getThemeColor();

  // Helper to get color classes dynamically
  const getBgColor = (isActive: boolean, isLocked: boolean) => {
      if (isLocked) return 'bg-gray-200 border-gray-300 text-gray-400 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-500';
      if (isActive) return 'bg-green-500 border-green-700 text-white'; // Completed
      
      // Current unlocked level specific colors
      if (progress.currentTrackId === 'python') return 'bg-blue-500 border-blue-700 text-white';
      if (progress.currentTrackId === 'javascript') return 'bg-yellow-400 border-yellow-600 text-white';
      if (progress.currentTrackId === 'html') return 'bg-orange-500 border-orange-700 text-white';
      return 'bg-pink-500 border-pink-700 text-white';
  };

  return (
    <div className="flex flex-col items-center py-8 px-4 w-full max-w-md mx-auto">
      {units.map((unit, unitIndex) => (
        <div key={unit.id} className="w-full mb-8">
          {/* Unit Header */}
          <div className={`mb-6 flex justify-between items-center text-${themeColor}-500 border-b-2 dark:border-gray-700 pb-2`}>
            <div>
                <h2 className="text-xl font-extrabold text-gray-700 dark:text-gray-200">{unit.title}</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">{unit.description}</p>
            </div>
            <span className="text-xs font-bold bg-gray-100 dark:bg-gray-700 dark:text-gray-300 px-2 py-1 rounded-lg">Unit {unitIndex + 1}</span>
          </div>

          <div className="flex flex-col items-center gap-4 relative">
            {unit.levels.map((level, index) => {
                // Determine Level Status
                const isCompleted = progress.completedLevels.includes(level.id);
                // First level of first unit is always unlocked if nothing completed
                // Otherwise, check if previous level (in this unit or previous unit) is done.
                // Simplified: we check if it is unlocked via context
                
                // Hacky way to find previous level ID for logic
                let prevLevelId = undefined;
                if (index > 0) prevLevelId = unit.levels[index-1].id;
                else if (unitIndex > 0) {
                    const prevUnit = units[unitIndex - 1];
                    prevLevelId = prevUnit.levels[prevUnit.levels.length - 1].id;
                }

                const isUnlocked = index === 0 && unitIndex === 0 ? true : (prevLevelId ? progress.completedLevels.includes(prevLevelId) : false);

                // Calculate horizontal offset for "winding path" look
                // 0 -> 0, 1 -> -40px, 2 -> 40px, 3 -> 0
                const offset = index % 4 === 1 ? -40 : index % 4 === 3 ? 40 : 0;

                return (
                    <div key={level.id} className="relative z-10" style={{ transform: `translateX(${offset}px)` }}>
                        {/* Circular Level Node */}
                        <motion.button
                            whileHover={isUnlocked ? { scale: 1.1 } : {}}
                            whileTap={isUnlocked ? { scale: 0.9 } : {}}
                            onClick={() => {
                                if(isUnlocked) navigate(`/lesson/${level.id}`);
                            }}
                            className={`
                                w-20 h-20 rounded-full flex items-center justify-center 
                                border-b-4 text-3xl shadow-lg transition-all
                                ${getBgColor(isCompleted, !isUnlocked)}
                            `}
                            disabled={!isUnlocked}
                        >
                            {isCompleted ? <Check size={32} strokeWidth={4} /> : 
                             !isUnlocked ? <Lock size={24} /> : 
                             <Star size={32} fill="currentColor" />}
                        </motion.button>
                        
                        {/* Crown/Tooltip for Current Level */}
                        {isUnlocked && !isCompleted && (
                             <motion.div 
                                initial={{ y: -10, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 text-xs font-bold py-1 px-3 rounded-lg border border-gray-200 dark:border-gray-600 shadow-sm whitespace-nowrap">
                                START
                                <div className="absolute bottom-[-5px] left-1/2 -translate-x-1/2 w-2 h-2 bg-white dark:bg-gray-700 border-b border-r border-gray-200 dark:border-gray-600 transform rotate-45"></div>
                             </motion.div>
                        )}
                    </div>
                );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};