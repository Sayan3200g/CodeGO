
import React, { useState } from 'react';
import { useUser } from '../context/UserContext';
import { TRACKS } from '../constants';
import Button from '../components/Button';
import { useNavigate } from 'react-router-dom';
import { TrackView } from './TrackView';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';

export const Home: React.FC = () => {
  const { progress, selectTrack } = useUser();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());

  const handleTrackSelect = (trackId: any) => {
    selectTrack(trackId);
  };

  const handleImageError = (id: string) => {
    setFailedImages(prev => new Set(prev).add(id));
  };

  const filteredTracks = TRACKS.filter(t => 
    t.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // If a track is selected, show the Gamified Tree View
  if (progress.currentTrackId) {
    const currentTrack = TRACKS.find(t => t.id === progress.currentTrackId);
    const isImageFailed = currentTrack && failedImages.has(currentTrack.id);

    return (
        <div className="w-full max-w-2xl mx-auto p-4 md:pt-8">
            <div className="flex justify-between items-center mb-8 bg-white dark:bg-gray-800 p-5 rounded-2xl border-2 border-gray-200 dark:border-gray-700 shadow-sm sticky top-2 z-30 transition-colors duration-200">
                 <div className="flex items-center gap-4">
                     <div className="w-14 h-14 p-2 rounded-xl bg-gray-50 dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 flex items-center justify-center text-3xl shadow-sm overflow-hidden">
                         {currentTrack?.logo && !isImageFailed ? (
                            <img 
                                src={currentTrack.logo} 
                                alt={currentTrack.title} 
                                className="w-full h-full object-contain"
                                onError={() => handleImageError(currentTrack.id)} 
                            />
                         ) : (
                            <span>{currentTrack?.icon || '🎓'}</span>
                         )}
                     </div>
                     <div>
                         <h2 className="text-xl font-extrabold text-gray-800 dark:text-gray-100">{currentTrack?.title || 'Learning Path'}</h2>
                         <p className="text-xs text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider">Current Course</p>
                     </div>
                 </div>
                 <Button 
                    variant="outline" 
                    onClick={() => selectTrack(null as any)} 
                    className="text-xs py-2 px-4 h-10 border-2 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400"
                 >
                     CHANGE
                 </Button>
            </div>
            <TrackView />
        </div>
    )
  }

  // Otherwise, show Track Selection
  return (
    <div className="p-6 max-w-6xl mx-auto flex flex-col items-center justify-center min-h-[80vh]">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-gray-800 dark:text-white mb-4">I want to learn...</h1>
        <p className="text-gray-500 dark:text-gray-400 text-lg mb-8">Select a path to start your coding adventure.</p>
        
        {/* Search Bar */}
        <div className="relative max-w-md mx-auto w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input 
                type="text" 
                placeholder="Search languages..." 
                className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 focus:outline-none focus:border-blue-400 transition-colors"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full pb-20">
        {filteredTracks.map((track) => {
          const isFailed = failedImages.has(track.id);

          return (
            <motion.div 
                key={track.id}
                whileHover={{ y: -5 }}
                className="flex flex-col h-full"
            >
                <button
                onClick={() => handleTrackSelect(track.id)}
                className={`
                    flex-1 bg-white dark:bg-gray-800 border-2 dark:border-gray-700 border-b-4 rounded-2xl p-6 flex flex-col items-center gap-4 text-center
                    hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition-all active:scale-95 active:border-b-2
                    shadow-sm
                `}
                >
                {track.logo && !isFailed ? (
                    <img 
                        src={track.logo} 
                        alt={track.title} 
                        className="w-16 h-16 mb-2 drop-shadow-sm object-contain"
                        onError={() => handleImageError(track.id)} 
                    />
                ) : (
                    <span className="text-5xl filter drop-shadow-sm mb-2">{track.icon}</span>
                )}
                <h3 className="font-extrabold text-xl text-gray-700 dark:text-gray-200">{track.title}</h3>
                <p className="text-sm text-gray-400 dark:text-gray-500 line-clamp-2">{track.description}</p>
                </button>
            </motion.div>
          );
        })}
      </div>
      
      {filteredTracks.length === 0 && (
          <div className="text-gray-400 text-lg">No languages found matching "{searchTerm}"</div>
      )}
    </div>
  );
};
