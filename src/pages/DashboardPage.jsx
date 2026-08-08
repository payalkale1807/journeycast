import React from 'react';
import HeroSection from '../components/dashboard/HeroSection';
import TravelSection from '../components/dashboard/TravelSection';
import LearningTopicSection from '../components/dashboard/LearningTopicSection';
import PodcastStyleSection from '../components/dashboard/PodcastStyleSection';
import RecentPodcastsSection from '../components/dashboard/RecentPodcastsSection';
import PixelButton from '../components/pixel/PixelButton';
import { Sparkles, ArrowRight, Mic } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DashboardPage = () => {
  const navigate = useNavigate();

  const handleGenerateClick = () => {
    navigate('/generate');
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-8">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Travel Calculator Section */}
      <TravelSection />

      {/* 3. Learning Topic Section */}
      <LearningTopicSection />

      {/* 4. Podcast Style Selector Section */}
      <PodcastStyleSection />

      {/* 5. Recent Podcasts List Section */}
      <RecentPodcastsSection />

      {/* 6. Bottom Large Golden Sparkling CTA Button */}
      <div className="pt-4 flex justify-center">
        <PixelButton
          variant="gold"
          onClick={handleGenerateClick}
          className="w-full sm:w-auto px-10 py-5 text-base md:text-lg animate-sparkle shadow-[6px_6px_0px_#451A03] hover:scale-105 transition-transform"
        >
          <Sparkles className="w-6 h-6 text-amber-900 animate-spin" />
          <Mic className="w-6 h-6 text-amber-900" />
          <span className="font-pixel-heading tracking-widest text-amber-950">
            GENERATE MY PODCAST
          </span>
          <ArrowRight className="w-6 h-6 text-amber-900" />
        </PixelButton>
      </div>
    </div>
  );
};

export default DashboardPage;
