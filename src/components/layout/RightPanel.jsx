import React from 'react';
import { useApp } from '../../context/AppContext';
import PixelAvatar from '../pixel/PixelAvatar';
import PixelProgressBar from '../pixel/PixelProgressBar';
import PixelCard from '../pixel/PixelCard';
import { Trophy, Compass, BookOpen, Clock, Mic, CheckCircle } from 'lucide-react';
import { PixelChestSVG, getAchievementIcon } from '../../utils/pixelHelpers';

const RightPanel = () => {
  const { user, achievements } = useApp();

  return (
    <aside className="w-80 bg-slate-50 border-l-4 border-slate-900 p-4 h-full space-y-5 select-none overflow-y-auto hidden xl:block">
      {/* Explorer Profile Card */}
      <PixelCard variant="gold" className="text-center space-y-3">
        <div className="flex justify-center pt-2">
          <div className="relative">
            <PixelAvatar size={64} />
            <div className="absolute -bottom-2 -right-2 bg-amber-400 border-2 border-slate-900 px-1.5 py-0.5 font-pixel-heading text-[10px] text-slate-900 shadow-[1px_1px_0px_#0F172A]">
              LVL {user.level}
            </div>
          </div>
        </div>

        <div>
          <h2 className="font-pixel-heading text-sm text-amber-950">{user.name}</h2>
          <p className="font-pixel-body text-xs font-semibold text-amber-800">{user.title}</p>
        </div>

        {/* XP Progress Bar */}
        <div className="space-y-1 text-left pt-1">
          <div className="flex justify-between font-pixel-heading text-[10px] text-amber-900">
            <span>XP PROGRESS</span>
            <span>{user.currentXp} / {user.nextLevelXp}</span>
          </div>
          <PixelProgressBar current={user.currentXp} max={user.nextLevelXp} color="gold" height="h-3.5" />
        </div>
      </PixelCard>

      {/* Explorer Stats Summary */}
      <PixelCard className="space-y-3">
        <h3 className="font-pixel-heading text-xs text-slate-900 flex items-center gap-2 border-b-2 border-slate-900 pb-2">
          <Compass className="w-4 h-4 text-violet-600" />
          <span>EXPLORER STATS</span>
        </h3>

        <div className="grid grid-cols-2 gap-2 font-pixel-body">
          <div className="bg-sky-50 border-2 border-slate-900 p-2 text-center">
            <div className="flex items-center justify-center gap-1 text-sky-700 text-xs font-bold mb-1">
              <Compass className="w-3.5 h-3.5" />
              <span>Journeys</span>
            </div>
            <span className="font-pixel-heading text-sm text-slate-900">{user.stats.journeys}</span>
          </div>

          <div className="bg-emerald-50 border-2 border-slate-900 p-2 text-center">
            <div className="flex items-center justify-center gap-1 text-emerald-700 text-xs font-bold mb-1">
              <Clock className="w-3.5 h-3.5" />
              <span>Hours</span>
            </div>
            <span className="font-pixel-heading text-sm text-slate-900">{user.stats.hoursLearned}h</span>
          </div>

          <div className="bg-violet-50 border-2 border-slate-900 p-2 text-center">
            <div className="flex items-center justify-center gap-1 text-violet-700 text-xs font-bold mb-1">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Topics</span>
            </div>
            <span className="font-pixel-heading text-sm text-slate-900">{user.stats.topicsExplored}</span>
          </div>

          <div className="bg-amber-50 border-2 border-slate-900 p-2 text-center">
            <div className="flex items-center justify-center gap-1 text-amber-700 text-xs font-bold mb-1">
              <Mic className="w-3.5 h-3.5" />
              <span>Podcasts</span>
            </div>
            <span className="font-pixel-heading text-sm text-slate-900">{user.stats.podcastsCreated}</span>
          </div>
        </div>
      </PixelCard>

      {/* Quest & Achievements Panel */}
      <PixelCard className="space-y-3">
        <div className="flex justify-between items-center border-b-2 border-slate-900 pb-2">
          <h3 className="font-pixel-heading text-xs text-slate-900 flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-500" />
            <span>ACHIEVEMENTS</span>
          </h3>
          <span className="font-pixel-heading text-[10px] text-amber-700 bg-amber-100 border border-slate-900 px-1.5 py-0.5">
            {achievements.filter(a => a.unlocked).length}/{achievements.length}
          </span>
        </div>

        <div className="space-y-2.5">
          {achievements.slice(0, 3).map((item) => {
            const Icon = getAchievementIcon(item.icon);
            return (
              <div 
                key={item.id} 
                className={`p-2.5 border-2 border-slate-900 flex items-start gap-3 ${
                  item.unlocked ? 'bg-emerald-50' : 'bg-slate-100 opacity-90'
                }`}
              >
                <div className="mt-0.5">
                  <PixelChestSVG unlocked={item.unlocked} size={28} />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex justify-between items-center">
                    <h4 className="font-pixel-heading text-[11px] text-slate-900">{item.title}</h4>
                    {item.unlocked && <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />}
                  </div>
                  <p className="font-pixel-body text-xs text-slate-600 leading-tight">{item.description}</p>
                  <PixelProgressBar 
                    current={item.progress} 
                    max={item.maxProgress} 
                    color={item.unlocked ? 'mint' : 'gold'}
                    height="h-2"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </PixelCard>
    </aside>
  );
};

export default RightPanel;
