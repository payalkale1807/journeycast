import React from 'react';
import { PixelRobotAvatar } from '../pixel/PixelAvatar';
import { Sparkles } from 'lucide-react';

const PixelRobotLoader = ({ currentStep, progressPercent }) => {
  const steps = [
    { label: 'Understanding topic', icon: '🧠' },
    { label: 'Writing script', icon: '📝' },
    { label: 'Creating voice', icon: '🎙️' },
    { label: 'Preparing podcast', icon: '✨' }
  ];

  return (
    <div className="flex flex-col items-center justify-center space-y-6 max-w-lg mx-auto text-center py-8">
      {/* Animated Robot Mascot */}
      <div className="relative animate-bounce-subtle">
        <PixelRobotAvatar size={84} />
        <div className="absolute -top-3 -right-3 text-amber-400 animate-spin">
          <Sparkles className="w-6 h-6" />
        </div>
      </div>

      <div className="space-y-2">
        <h2 className="font-pixel-heading text-lg md:text-xl text-violet-900 tracking-wider">
          AI PODCAST GENERATOR
        </h2>
        <p className="font-pixel-body font-bold text-sm text-slate-700">
          Our pixel bot is crafting your custom learning adventure!
        </p>
      </div>

      {/* Animated Multi-Step Indicators */}
      <div className="w-full space-y-2.5 text-left bg-white border-3 border-slate-900 p-4 shadow-[4px_4px_0px_#0F172A]">
        {steps.map((step, idx) => {
          const isDone = idx < currentStep;
          const isCurrent = idx === currentStep;

          return (
            <div 
              key={step.label}
              className={`flex items-center gap-3 p-2 border-2 transition-all ${
                isDone 
                  ? 'bg-emerald-100 border-emerald-600 text-emerald-900' 
                  : isCurrent 
                  ? 'bg-violet-100 border-violet-600 text-violet-900 font-bold animate-pulse'
                  : 'bg-slate-50 border-slate-300 text-slate-400'
              }`}
            >
              <span className="text-base">{step.icon}</span>
              <span className="font-pixel-body text-sm flex-1">{step.label}</span>
              {isDone && <span className="font-pixel-heading text-xs text-emerald-700">DONE</span>}
              {isCurrent && <span className="font-pixel-heading text-xs text-violet-700">IN PROGRESS...</span>}
            </div>
          );
        })}
      </div>

      {/* Smooth Progress Bar */}
      <div className="w-full space-y-1">
        <div className="flex justify-between font-pixel-heading text-xs text-slate-800">
          <span>PROGRESS</span>
          <span>{progressPercent}%</span>
        </div>
        <div className="w-full h-5 border-3 border-slate-900 bg-slate-200 shadow-[2px_2px_0px_#0F172A] relative overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-amber-400 via-violet-500 to-emerald-400 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Estimated Time Remaining */}
      <div className="bg-amber-100 border-2 border-slate-900 px-4 py-2 font-pixel-heading text-xs text-amber-950 shadow-[2px_2px_0px_#0F172A]">
        ESTIMATED TIME: ~{Math.max(1, Math.ceil((100 - progressPercent) / 20))} SECONDS
      </div>
    </div>
  );
};

export default PixelRobotLoader;
