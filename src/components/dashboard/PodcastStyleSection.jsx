import React from 'react';
import PixelCard from '../pixel/PixelCard';
import { Mic, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import mockData from '../../data/mockData.json';
import { getStyleIcon } from '../../utils/pixelHelpers';

const PodcastStyleSection = () => {
  const { activeDraft, setActiveDraft } = useApp();

  const handleSelectStyle = (styleName) => {
    setActiveDraft(prev => ({
      ...prev,
      style: styleName
    }));
  };

  return (
    <PixelCard className="space-y-4">
      <div className="flex items-center gap-2 border-b-2 border-slate-900 pb-2">
        <Mic className="w-5 h-5 text-indigo-700" />
        <h2 className="font-pixel-heading text-sm text-slate-900">CHOOSE PODCAST STYLE</h2>
      </div>

      <p className="font-pixel-body text-xs font-semibold text-slate-600">
        Select how you want your AI podcast presented and structured:
      </p>

      {/* Grid of Pixel Style Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {mockData.podcastStyles.map((item) => {
          const isSelected = activeDraft.style === item.name || activeDraft.style === item.id;
          const Icon = getStyleIcon(item.icon);

          return (
            <div
              key={item.id}
              onClick={() => handleSelectStyle(item.name)}
              className={`pixel-card p-3 cursor-pointer transition-all duration-150 relative ${
                isSelected
                  ? 'bg-amber-100 border-4 border-amber-600 shadow-[6px_6px_0px_#78350F] ring-4 ring-amber-300 ring-offset-2 -translate-y-1'
                  : 'bg-white hover:bg-violet-50 hover:-translate-y-1'
              }`}
            >
              {/* Badge */}
              <div className="flex justify-between items-center mb-2">
                <div className={`p-1.5 border border-slate-900 ${isSelected ? 'bg-amber-400 text-amber-950' : 'bg-violet-100 text-violet-800'}`}>
                  {Icon}
                </div>
                {item.badge && (
                  <span className="font-pixel-heading text-[8px] bg-indigo-100 border border-slate-900 px-1 py-0.5 text-indigo-900">
                    {item.badge}
                  </span>
                )}
              </div>

              <h3 className="font-pixel-heading text-xs text-slate-900 mb-1">{item.name}</h3>
              <p className="font-pixel-body text-[11px] text-slate-600 leading-tight">
                {item.tagline}
              </p>

              {isSelected && (
                <div className="absolute top-1 right-1 text-amber-600">
                  <Sparkles className="w-3.5 h-3.5 animate-spin" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </PixelCard>
  );
};

export default PodcastStyleSection;
