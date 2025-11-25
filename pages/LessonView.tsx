import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getUnitsForTrack } from '../constants';
import { useUser } from '../context/UserContext';
import Button from '../components/Button';
import { X, CheckCircle, AlertCircle, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';
import { playAudio } from '../utils/sound';

type FeedbackState = 'idle' | 'correct' | 'wrong';

type QuestionState = {
  selectedOption: string | null;
  feedback: FeedbackState;
};

export const LessonView: React.FC = () => {
  const { levelId } = useParams<{ levelId: string }>();
  const navigate = useNavigate();
  const { progress, completeLevel } = useUser();
  
  // Find level data
  let currentLevel = null;
  const trackUnits = getUnitsForTrack(progress.currentTrackId || 'python');
  
  for (const unit of trackUnits) {
    const found = unit.levels.find(l => l.id === levelId);
    if (found) {
        currentLevel = found;
        break;
    }
  }

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  // Store state for each question index
  const [history, setHistory] = useState<Record<number, QuestionState>>({});
  const [hearts, setHearts] = useState(5);

  // Derived state for current question
  const currentQuestionState = history[currentQuestionIndex] || { selectedOption: null, feedback: 'idle' };
  const { selectedOption, feedback } = currentQuestionState;

  const handleRetry = () => {
      playAudio('click');
      setHearts(5);
      setCurrentQuestionIndex(0);
      setHistory({});
  };

  if (hearts === 0) {
      return (
          <div className="flex flex-col h-screen bg-white dark:bg-gray-900 items-center justify-center p-6 transition-colors duration-200">
              <div className="relative mb-6 animate-bounce">
                  <Heart size={100} className="text-gray-200 dark:text-gray-700" fill="currentColor" />
                  <div className="absolute inset-0 flex items-center justify-center">
                      <X size={50} className="text-red-500" strokeWidth={4} />
                  </div>
              </div>
              
              <h1 className="text-3xl font-extrabold text-gray-800 dark:text-white mb-2">Out of Hearts!</h1>
              <p className="text-gray-500 dark:text-gray-400 mb-8 text-center text-lg max-w-sm">
                  You need hearts to complete a lesson. Don't worry, mistakes help you learn!
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 w-full max-w-sm">
                  <Button variant="secondary" fullWidth onClick={() => { playAudio('click'); navigate('/learn'); }}>
                      QUIT
                  </Button>
                  <Button variant="primary" fullWidth onClick={handleRetry}>
                      RETRY LEVEL
                  </Button>
              </div>
          </div>
      );
  }

  if (!currentLevel) {
      return <div className="p-10 text-center dark:text-white">Level not found</div>;
  }

  const question = currentLevel.questions[currentQuestionIndex];
  const progressBarWidth = ((currentQuestionIndex + 1) / currentLevel.questions.length) * 100;

  const updateHistory = (updates: Partial<QuestionState>) => {
      setHistory(prev => ({
          ...prev,
          [currentQuestionIndex]: { ...currentQuestionState, ...updates }
      }));
  };

  const handleOptionSelect = (optId: string) => {
    if (feedback === 'idle') {
        updateHistory({ selectedOption: optId });
        playAudio('click');
    }
  };

  const handleCheck = () => {
    if (!selectedOption) return;

    if (selectedOption === question.correctAnswer) {
        updateHistory({ feedback: 'correct' });
        playAudio('correct');
    } else {
        updateHistory({ feedback: 'wrong' });
        setHearts(h => Math.max(0, h - 1));
        playAudio('wrong');
    }
  };

  const handleContinue = () => {
    // This is the "Continue" action
    if (currentQuestionIndex < (currentLevel?.questions.length || 0) - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        playAudio('click');
    } else {
        handleFinish();
    }
  };

  const handleFinish = () => {
      playAudio('complete');
      confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
      });
      if(currentLevel) {
          completeLevel(currentLevel.id, currentLevel.xpReward);
      }
      setTimeout(() => {
          navigate('/learn');
      }, 2000);
  };

  const handlePrevNav = () => {
      if (currentQuestionIndex > 0) {
          setCurrentQuestionIndex(prev => prev - 1);
          playAudio('click');
      }
  };

  const handleNextNav = () => {
      if (currentQuestionIndex < (currentLevel?.questions.length || 0) - 1) {
          setCurrentQuestionIndex(prev => prev + 1);
          playAudio('click');
      }
  };

  return (
    <div className="flex flex-col h-screen bg-white dark:bg-gray-900 transition-colors duration-200">
        {/* Header */}
        <div className="p-4 flex items-center gap-4 max-w-3xl mx-auto w-full">
            <button 
                onClick={() => { playAudio('click'); navigate('/learn'); }} 
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
            >
                <X size={28} />
            </button>
            <div className="flex-1 h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progressBarWidth}%` }}
                    transition={{ duration: 0.5 }}
                    className="h-full bg-green-500 rounded-full"
                />
            </div>
            <div className="text-red-500 font-bold flex items-center gap-1">
                <Heart size={24} fill="currentColor" className="text-red-500" /> {hearts}
            </div>
        </div>

        {/* Question Area */}
        <div className="flex-1 overflow-y-auto flex flex-col items-center justify-center p-6 max-w-2xl mx-auto w-full">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-700 dark:text-gray-100 mb-8 text-center">
                {question.prompt}
            </h1>

            {question.codeSnippet && (
                <div className="bg-gray-800 text-gray-100 p-6 rounded-2xl font-mono text-lg mb-8 shadow-inner w-full border-l-4 border-gray-600">
                    <pre className="whitespace-pre-wrap break-words">
                        {question.codeSnippet.replace('___', '______')}
                    </pre>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                {question.options.map((opt, idx) => (
                    <button
                        key={opt.id}
                        onClick={() => handleOptionSelect(opt.id)}
                        disabled={feedback !== 'idle'}
                        className={`
                            p-4 rounded-xl border-2 border-b-4 text-lg font-bold transition-all
                            ${selectedOption === opt.id 
                                ? 'bg-blue-100 border-blue-400 text-blue-600 dark:bg-blue-900 dark:border-blue-700 dark:text-blue-300' 
                                : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-700'}
                            ${feedback !== 'idle' && opt.id === question.correctAnswer ? 'bg-green-100 border-green-500 text-green-700 dark:bg-green-900/40 dark:border-green-600 dark:text-green-300' : ''}
                            ${feedback === 'wrong' && selectedOption === opt.id ? 'bg-red-100 border-red-500 text-red-700 dark:bg-red-900/40 dark:border-red-600 dark:text-red-300' : ''}
                        `}
                    >
                        {feedback !== 'idle' && opt.id === question.correctAnswer ? 
                            <span className="mr-2">Correct:</span> : null
                        }
                         {opt.text}
                    </button>
                ))}
            </div>
        </div>

        {/* Footer / Feedback Area */}
        <div className={`
            border-t-2 p-4 pb-8 transition-colors duration-300
            ${feedback === 'correct' ? 'bg-green-100 border-green-200 dark:bg-green-900/20 dark:border-green-800' : 
              feedback === 'wrong' ? 'bg-red-100 border-red-200 dark:bg-red-900/20 dark:border-red-800' : 'bg-white border-gray-100 dark:bg-gray-900 dark:border-gray-800'}
        `}>
            <div className="max-w-4xl mx-auto flex items-center gap-3">
                
                {/* Previous Button */}
                <button
                    onClick={handlePrevNav}
                    disabled={currentQuestionIndex === 0}
                    className="p-3 text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    aria-label="Previous Question"
                >
                    <ChevronLeft size={32} />
                </button>

                <div className="flex-1 flex flex-col md:flex-row items-center justify-between gap-4">
                    {feedback === 'idle' && (
                        <>
                            <div className="flex-1 hidden md:block"></div>
                            <Button 
                                fullWidth 
                                onClick={handleCheck} 
                                disabled={!selectedOption} 
                                variant={selectedOption ? 'success' : 'secondary'}
                                className="md:w-48"
                            >
                                CHECK
                            </Button>
                        </>
                    )}

                    {feedback === 'correct' && (
                        <>
                            <div className="flex items-center gap-4 text-green-700 dark:text-green-400 mb-2 md:mb-0">
                                <div className="bg-white dark:bg-green-900 p-2 rounded-full hidden sm:block">
                                    <CheckCircle size={32} className="text-green-500" />
                                </div>
                                <div>
                                    <h3 className="font-extrabold text-xl">Excellent!</h3>
                                    <p className="text-sm hidden sm:block">{question.explanation}</p>
                                </div>
                            </div>
                            <Button variant="success" className="md:w-48" onClick={handleContinue}>
                                {currentQuestionIndex === (currentLevel.questions.length - 1) ? 'FINISH' : 'CONTINUE'}
                            </Button>
                        </>
                    )}

                    {feedback === 'wrong' && (
                        <>
                            <div className="flex items-center gap-4 text-red-700 dark:text-red-400 mb-2 md:mb-0">
                                <div className="bg-white dark:bg-red-900 p-2 rounded-full hidden sm:block">
                                    <AlertCircle size={32} className="text-red-500" />
                                </div>
                                <div>
                                    <h3 className="font-extrabold text-xl">Incorrect</h3>
                                    <p className="text-sm hidden sm:block">Correct Answer: {question.options.find(o => o.id === question.correctAnswer)?.text}</p>
                                </div>
                            </div>
                            <Button variant="danger" className="md:w-48" onClick={handleContinue}>
                                GOT IT
                            </Button>
                        </>
                    )}
                </div>

                {/* Next Button */}
                <button
                    onClick={handleNextNav}
                    disabled={currentQuestionIndex === (currentLevel.questions.length - 1)}
                    className="p-3 text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    aria-label="Next Question"
                >
                    <ChevronRight size={32} />
                </button>
            </div>
        </div>
    </div>
  );
};