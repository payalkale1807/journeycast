import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PixelRobotLoader from '../components/generator/PixelRobotLoader';
import PixelCard from '../components/pixel/PixelCard';
import { useApp } from '../context/AppContext';
import confetti from 'canvas-confetti';

const GeneratePage = () => {
  const { activeDraft, createPodcast } = useApp();
  const [currentStep, setCurrentStep] = useState(0);
  const [progressPercent, setProgressPercent] = useState(5);
  const navigate = useNavigate();

  useEffect(() => {
    // Multi-step progress simulation
    const interval = setInterval(() => {
      setProgressPercent(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const next = prev + 5;
        if (next >= 25 && next < 50) setCurrentStep(1);
        if (next >= 50 && next < 75) setCurrentStep(2);
        if (next >= 75) setCurrentStep(3);
        return next;
      });
    }, 180);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progressPercent >= 100) {
      // Trigger festive confetti micro-animation
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 }
      });

      // Save created podcast and navigate to player page
      createPodcast(activeDraft);

      const timeout = setTimeout(() => {
        navigate('/player');
      }, 1000);

      return () => clearTimeout(timeout);
    }
  }, [progressPercent]);

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6 select-none">
      <PixelCard variant="purple" className="p-8">
        <PixelRobotLoader 
          currentStep={currentStep} 
          progressPercent={progressPercent} 
        />
      </PixelCard>
    </div>
  );
};

export default GeneratePage;
