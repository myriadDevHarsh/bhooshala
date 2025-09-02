import React, { useState } from 'react';
import HeroSection from './components/HeroSection';
import TrainingDetailsPage from './components/TrainingDetailsPage';

function App() {
  const [currentPage, setCurrentPage] = useState<'hero' | 'training'>('hero');

  const handleGetStarted = () => {
    setCurrentPage('training');
  };

  const handleBack = () => {
    setCurrentPage('hero');
  };

  return (
    <div className="min-h-screen">
      <div className={`transition-all duration-700 ease-in-out `}>
	{(currentPage == 'hero') ? <HeroSection onGetStarted={handleGetStarted} /> : <TrainingDetailsPage onBack={handleBack} />}
      </div>
    </div>
  );
}

export default App;
