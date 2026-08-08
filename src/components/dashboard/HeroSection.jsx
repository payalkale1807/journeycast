import React from 'react';
import PixelLandscape from '../pixel/PixelLandscape';
import { useApp } from '../../context/AppContext';
import { Sparkles, MapPin } from 'lucide-react';

const HeroSection = () => {
  const { user } = useApp();

  return (
    <div className="relative border-4 border-slate-900 shadow-[4px_4px_0px_#0F172A] overflow-hidden bg-sky-200">
      {/* Animated Pixel Art Landscape Background */}
      <PixelLandscape height="h-56 md:h-64" />

      {/* Overlay Welcome Content */}
      <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between pointer-events-none z-20">
        {/* Top Explorer Greeting Banner */}
        <div className="inline-flex items-center gap-2 bg-white/95 border-2 border-slate-900 px-3 py-1.5 shadow-[2px_2px_0px_#0F172A] self-start pointer-events-auto">
          <span className="text-sm">👋</span>
          <span className="font-pixel-heading text-xs text-slate-800">
            Welcome back, <span className="text-violet-700">{user.name}</span>!
          </span>
          <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin" />
        </div>

        {/* Large Pixel Heading */}
        <div className="bg-white/90 backdrop-blur-none border-3 border-slate-900 p-4 md:p-5 shadow-[4px_4px_0px_#0F172A] max-w-xl pointer-events-auto">
          <h1 className="font-pixel-heading text-lg md:text-2xl text-slate-900 leading-snug tracking-wider">
            WHERE SHALL WE GO TODAY?
          </h1>
          <p className="font-pixel-body font-bold text-sm text-slate-700 mt-1 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-emerald-600 inline" />
            Turn any commute or travel route into an immersive AI learning quest.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
