import React, { useState, useEffect } from 'react';
import CandleAnimation from './components/CandleAnimation';
import BirthdayMessage from './components/BirthdayMessage';
import LoadingScreen from './components/LoadingScreen';
import StarryBackground from './components/StarryBackground';

const App: React.FC = () => {
  const [animationFinished, setAnimationFinished] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isOpeningCard, setIsOpeningCard] = useState(false);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleAnimationEnd = () => {
    setIsOpeningCard(true);
    // After the flip animation is complete, set animationFinished
    // The animation duration is 1s (1000ms)
    setTimeout(() => {
      setAnimationFinished(true);
    }, 1000); 
  };
  
  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="w-full h-screen bg-gradient-to-br from-sky-100 via-sky-200 to-blue-200 text-slate-800 flex items-center justify-center perspective overflow-hidden relative">
        <StarryBackground />
        <div className={`relative w-full h-full transition-transform duration-1000 transform-style-3d ${isOpeningCard ? 'rotate-y-180' : ''}`}>
            {/* Card Front */}
            <div className="absolute w-full h-full backface-hidden flex items-center justify-center">
              {!animationFinished && <CandleAnimation onAnimationEnd={handleAnimationEnd} />}
            </div>

            {/* Card Back */}
            <div className="absolute w-full h-full backface-hidden rotate-y-180 flex items-center justify-center">
              <BirthdayMessage />
            </div>
        </div>
    </div>
  );
};

export default App;