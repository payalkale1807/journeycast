import React from 'react';
import PixelCard from '../components/pixel/PixelCard';
import PixelProgressBar from '../components/pixel/PixelProgressBar';
import PixelButton from '../components/pixel/PixelButton';
import { useApp } from '../context/AppContext';
import { Trophy, CheckCircle, Sparkles } from 'lucide-react';
import { PixelChestSVG, getAchievementIcon, PixelCoinSVG } from '../utils/pixelHelpers';
import confetti from 'canvas-confetti';

const AchievementsPage = () => {
  const { achievements, addXp, showNotification } = useApp();

  const handleClaimReward = (ach) => {
    addXp(ach.rewardXp, `Claimed Reward for ${ach.title}`);
    confetti({ particleCount: 40, spread: 50 });
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto select-none">
      <div className="flex items-center gap-3 bg-white border-3 border-slate-900 p-4 shadow-[4px_4px_0px_#0F172A]">
        <div className="p-2 bg-amber-500 border border-slate-900 text-slate-950">
          <Trophy className="w-6 h-6" />
        </div>
        <div>
          <h1 className="font-pixel-heading text-lg text-slate-900">ACHIEVEMENTS & QUEST TREE</h1>
          <p className="font-pixel-body font-bold text-xs text-slate-600">
            Complete learning quests to unlock rewards, coins, and bonus XP!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {achievements.map((item) => {
          return (
            <PixelCard 
              key={item.id}
              variant={item.unlocked ? 'gold' : 'default'}
              className="space-y-3"
            >
              <div className="flex items-start gap-3">
                <PixelChestSVG unlocked={item.unlocked} size={36} />
                
                <div className="flex-1 space-y-1">
                  <div className="flex justify-between items-center">
                    <h3 className="font-pixel-heading text-xs text-slate-900">{item.title}</h3>
                    {item.unlocked && (
                      <span className="font-pixel-heading text-[9px] bg-emerald-200 border border-slate-900 px-1.5 py-0.5 text-emerald-900 flex items-center gap-1">
                        <CheckCircle className="w-3 h-3 text-emerald-700" /> UNLOCKED
                      </span>
                    )}
                  </div>
                  
                  <p className="font-pixel-body text-xs text-slate-700">{item.description}</p>

                  <div className="pt-1">
                    <div className="flex justify-between font-pixel-heading text-[10px] text-slate-600 mb-1">
                      <span>PROGRESS</span>
                      <span>{item.progress} / {item.maxProgress}</span>
                    </div>
                    <PixelProgressBar 
                      current={item.progress} 
                      max={item.maxProgress} 
                      color={item.unlocked ? 'mint' : 'purple'}
                    />
                  </div>
                </div>
              </div>

              {item.unlocked && (
                <div className="pt-2 border-t border-amber-300 flex justify-between items-center">
                  <div className="flex items-center gap-1 font-pixel-heading text-xs text-amber-900">
                    <PixelCoinSVG size={18} />
                    <span>+{item.rewardXp} XP REWARD</span>
                  </div>
                  <PixelButton 
                    variant="gold" 
                    onClick={() => handleClaimReward(item)}
                    className="text-[10px] py-1 px-2"
                  >
                    CLAIM REWARD <Sparkles className="w-3 h-3 text-amber-900" />
                  </PixelButton>
                </div>
              )}
            </PixelCard>
          );
        })}
      </div>
    </div>
  );
};

export default AchievementsPage;
