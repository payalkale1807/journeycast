import React from 'react';
import PixelCard from '../pixel/PixelCard';
import PixelInput from '../pixel/PixelInput';
import { BookOpen, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import mockData from '../../data/mockData.json';

const LearningTopicSection = () => {
  const { activeDraft, setActiveDraft } = useApp();

  const handleSelectExample = (topicLabel) => {
    setActiveDraft(prev => ({
      ...prev,
      topic: topicLabel
    }));
  };

  return (
    <PixelCard variant="purple" className="space-y-4">
      <div className="flex items-center gap-2 border-b-2 border-slate-900 pb-2">
        <BookOpen className="w-5 h-5 text-violet-700" />
        <h2 className="font-pixel-heading text-sm text-slate-900">WHAT DO YOU WANT TO LEARN?</h2>
      </div>

      <div className="space-y-3">
        <label className="font-pixel-body font-bold text-sm text-slate-800 block">
          Enter any topic or subject you are curious about today:
        </label>
        
        <PixelInput
          value={activeDraft.topic || ''}
          onChange={(e) => setActiveDraft(prev => ({ ...prev, topic: e.target.value }))}
          placeholder="What would you like to learn today? (e.g. Quantum Physics, Italian Cooking)..."
          icon={Sparkles}
        />
      </div>

      {/* Suggested Topic Examples */}
      <div className="space-y-2 pt-1">
        <span className="font-pixel-body text-xs font-bold text-slate-600 uppercase tracking-wider block">
          Popular Explorer Topics (Click to Select):
        </span>

        <div className="flex flex-wrap gap-2">
          {mockData.learningTopics.map((item) => {
            const isSelected = activeDraft.topic === item.label;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectExample(item.label)}
                className={`font-pixel-body font-bold text-xs px-3 py-1.5 border-2 border-slate-900 transition-all ${
                  isSelected
                    ? 'bg-violet-600 text-white shadow-[2px_2px_0px_#0F172A] -translate-y-0.5'
                    : 'bg-white text-slate-800 hover:bg-violet-100 hover:shadow-[1px_1px_0px_#0F172A]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </PixelCard>
  );
};

export default LearningTopicSection;
