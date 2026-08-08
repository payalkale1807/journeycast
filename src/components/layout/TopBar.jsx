import React from 'react';
import { useApp } from '../../context/AppContext';
import { Flame, Settings, Sun, Sparkles } from 'lucide-react';
import PixelAvatar from '../pixel/PixelAvatar';
import { PixelCoinSVG } from '../../utils/pixelHelpers';

const TopBar = () => {
  const { user } = useApp();

  return (
    <header className="bg-sky-100/90 backdrop-blur-none border-b-4 border-slate-900 px-6 py-3 flex items-center justify-between sticky top-0 z-20 select-none">
      {/* App Badge / Subtitle */}
      <div className="flex items-center gap-2">
        <div className="bg-amber-300 text-slate-900 border-2 border-slate-900 px-3 py-1 font-pixel-heading text-[10px] shadow-[2px_2px_0px_#0F172A] flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-800" />
          <span>RPG LEARNING MODE</span>
        </div>
      </div>

      {/* Top Bar Stats & Controls */}
      <div className="flex items-center gap-4">
        {/* XP Counter */}
        <div className="bg-amber-100 border-2 border-slate-900 px-3 py-1.5 flex items-center gap-2 shadow-[2px_2px_0px_#0F172A]">
          <PixelCoinSVG size={18} />
          <span className="font-pixel-heading text-xs text-amber-900">
            {user.currentXp} XP
          </span>
        </div>

        {/* Daily Streak */}
        <div className="bg-orange-100 border-2 border-slate-900 px-3 py-1.5 flex items-center gap-2 shadow-[2px_2px_0px_#0F172A]">
          <Flame className="w-4 h-4 text-orange-600 fill-orange-500 animate-bounce-subtle" />
          <span className="font-pixel-heading text-xs text-orange-950">
            {user.streakDays} STREAK
          </span>
        </div>

        {/* Level Badge */}
        <div className="bg-violet-200 border-2 border-slate-900 px-3 py-1.5 flex items-center gap-2 shadow-[2px_2px_0px_#0F172A]">
          <span className="font-pixel-heading text-xs text-violet-950">
            LVL {user.level}
          </span>
        </div>

        {/* Avatar */}
        <div className="flex items-center gap-2 pl-2 border-l-2 border-slate-300">
          <PixelAvatar size={36} />
          <span className="font-pixel-body font-bold text-sm text-slate-800 hidden md:inline">
            {user.name}
          </span>
        </div>

        {/* Icon Action Buttons */}
        <div className="flex items-center gap-2">
          <button className="bg-white hover:bg-slate-100 p-2 border-2 border-slate-900 shadow-[2px_2px_0px_#0F172A] active:translate-x-0.5 active:translate-y-0.5">
            <Sun className="w-4 h-4 text-amber-600" />
          </button>
          <button className="bg-white hover:bg-slate-100 p-2 border-2 border-slate-900 shadow-[2px_2px_0px_#0F172A] active:translate-x-0.5 active:translate-y-0.5">
            <Settings className="w-4 h-4 text-slate-700" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
