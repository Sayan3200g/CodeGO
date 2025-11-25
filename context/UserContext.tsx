import React, { createContext, useContext, useEffect, useState } from 'react';
import { UserProgress, TrackId } from '../types';
import { auth, db } from '../services/firebase';
import { onAuthStateChanged, User, signOut as firebaseSignOut } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

interface UserContextType {
  progress: UserProgress;
  user: User | null;
  authLoading: boolean;
  selectTrack: (trackId: TrackId) => void;
  completeLevel: (levelId: string, xp: number) => void;
  isLevelCompleted: (levelId: string) => boolean;
  isLevelUnlocked: (levelId: string, previousLevelId?: string) => boolean;
  logout: () => Promise<void>;
}

const DEFAULT_PROGRESS: UserProgress = {
  xp: 0,
  streak: 0,
  lastLoginDate: new Date().toISOString(),
  completedLevels: [],
  currentTrackId: null,
  hearts: 5,
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<UserProgress>(DEFAULT_PROGRESS);
  const [isLoaded, setIsLoaded] = useState(false);
  const [cloudSynced, setCloudSynced] = useState(false);
  
  // Firebase Auth State
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Monitor Auth State & Initial Sync
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);

      if (currentUser) {
        // User logged in: Fetch cloud data
        try {
            const userRef = doc(db, 'users', currentUser.uid);
            const snap = await getDoc(userRef);
            
            if (snap.exists()) {
                // Cloud data exists: Load it (Cloud is source of truth)
                const data = snap.data() as UserProgress;
                console.log("Loaded progress from cloud");
                setProgress(data);
            } else {
                // No cloud data (New user): Save current guest progress to cloud
                console.log("Creating new cloud profile with local progress");
                await setDoc(userRef, progress);
            }
            // Mark as synced so subsequent updates can push to cloud
            setCloudSynced(true);
        } catch(e) {
            console.error("Cloud sync failed", e);
            // Even if failed, we allow local play, but maybe retry sync later
        }
      } else {
          setCloudSynced(false);
      }
    });
    return () => unsubscribe();
  }, []); // Note: 'progress' dependency omitted to avoid re-running on progress change. We only want this logic on AUTH change.
          // This captures the 'progress' value at the time the effect sets up (initial render or closure), 
          // which is effectively the guest progress we want to preserve if it's the very first action.

  // Load from LocalStorage on mount (for Guest / Offline)
  useEffect(() => {
    const saved = localStorage.getItem('codinglearn_progress');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Basic streak logic check on load
        const lastLogin = new Date(parsed.lastLoginDate);
        const today = new Date();
        const diffTime = Math.abs(today.getTime() - lastLogin.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
        
        // If more than 2 days (gap of 1 day), reset streak
        if (diffDays > 2) {
            parsed.streak = 0;
        }

        setProgress(parsed);
      } catch (e) {
        console.error("Failed to load progress", e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save changes (to LocalStorage AND Firestore)
  useEffect(() => {
    // 1. Always save to LocalStorage
    if (isLoaded) {
      localStorage.setItem('codinglearn_progress', JSON.stringify(progress));
    }

    // 2. If Logged In AND Initial Sync Complete, save to Firestore
    if (user && cloudSynced) {
        const saveToCloud = async () => {
            try {
                const userRef = doc(db, 'users', user.uid);
                await setDoc(userRef, progress, { merge: true });
            } catch (e) {
                console.error("Failed to save to cloud", e);
            }
        };
        saveToCloud();
    }
  }, [progress, isLoaded, user, cloudSynced]);

  const selectTrack = (trackId: TrackId) => {
    setProgress((prev) => ({ ...prev, currentTrackId: trackId }));
  };

  const completeLevel = (levelId: string, xp: number) => {
    setProgress((prev) => {
      // Check for streak increment
      const lastLoginDate = new Date(prev.lastLoginDate).toDateString();
      const todayDate = new Date().toDateString();
      let newStreak = prev.streak;
      
      if (lastLoginDate !== todayDate) {
        newStreak += 1;
      }

      // If re-doing level
      if (prev.completedLevels.includes(levelId)) {
        return {
            ...prev,
            xp: prev.xp + Math.floor(xp / 2),
            lastLoginDate: new Date().toISOString(),
            streak: newStreak > prev.streak ? newStreak : prev.streak
        };
      }

      // New completion
      return {
        ...prev,
        completedLevels: [...prev.completedLevels, levelId],
        xp: prev.xp + xp,
        lastLoginDate: new Date().toISOString(),
        streak: newStreak > prev.streak ? newStreak : prev.streak
      };
    });
  };

  const isLevelCompleted = (levelId: string) => {
    return progress.completedLevels.includes(levelId);
  };

  const isLevelUnlocked = (levelId: string, previousLevelId?: string) => {
    if (!previousLevelId) return true; 
    return progress.completedLevels.includes(previousLevelId);
  };

  const logout = async () => {
    await firebaseSignOut(auth);
    setCloudSynced(false);
    // Optional: Clear progress on logout or keep it? 
    // Usually keeping it allows another user to log in and overwrite, or guest to continue.
    // For safety in this demo, we keep the state in memory/localStorage until a new user overwrites it.
  };

  return (
    <UserContext.Provider value={{ 
      progress, 
      user, 
      authLoading,
      selectTrack, 
      completeLevel, 
      isLevelCompleted, 
      isLevelUnlocked,
      logout
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within UserProvider');
  return context;
};