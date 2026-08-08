import React, { useState } from 'react';
import PixelCard from '../pixel/PixelCard';
import PixelButton from '../pixel/PixelButton';
import { Play, Heart, Trash2, Headphones, ArrowRight, ShieldCheck, Brain, Database, Scroll } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';

const RecentPodcastsSection = () => {
  const { podcasts, toggleFavorite, deletePodcast, setSelectedPodcast } = useApp();
  const [visibleCount, setVisibleCount] = useState(3);
  const navigate = useNavigate();

  const handlePlayPodcast = (pod) => {
    setSelectedPodcast(pod);
    navigate('/player');
  };

  const getThumbnailIcon = (type) => {
    switch (type) {
      case 'shield': return <ShieldCheck className="w-6 h-6 text-emerald-600" />;
      case 'brain': return <Brain className="w-6 h-6 text-pink-600" />;
      case 'database': return <Database className="w-6 h-6 text-sky-600" />;
      case 'scroll': default: return <Scroll className="w-6 h-6 text-amber-600" />;
    }
  };

  return (
    <PixelCard className="space-y-4">
      <div className="flex justify-between items-center border-b-2 border-slate-900 pb-2">
        <div className="flex items-center gap-2">
          <Headphones className="w-5 h-5 text-violet-700" />
          <h2 className="font-pixel-heading text-sm text-slate-900">RECENT PODCASTS</h2>
        </div>
        <PixelButton 
          variant="default" 
          onClick={() => navigate('/history')}
          className="text-[10px] py-1 px-2"
        >
          VIEW ALL <ArrowRight className="w-3 h-3" />
        </PixelButton>
      </div>

      <div className="space-y-3">
        {podcasts.slice(0, visibleCount).map((pod) => (
          <div
            key={pod.id}
            className="bg-slate-50 border-2 border-slate-900 p-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 shadow-[2px_2px_0px_#0F172A] hover:bg-violet-50 transition-colors"
          >
            {/* Thumbnail + Details */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white border-2 border-slate-900 flex items-center justify-center shadow-[1px_1px_0px_#0F172A]">
                {getThumbnailIcon(pod.thumbnail)}
              </div>

              <div>
                <h3 className="font-pixel-heading text-xs text-slate-900 hover:text-violet-700 cursor-pointer" onClick={() => handlePlayPodcast(pod)}>
                  {pod.title}
                </h3>
                <div className="flex items-center gap-2 font-pixel-body text-xs text-slate-600 mt-1">
                  <span className="bg-violet-100 border border-slate-800 px-1.5 py-0.5 text-[10px]">
                    {pod.style}
                  </span>
                  <span>•</span>
                  <span>{pod.duration}</span>
                  <span>•</span>
                  <span>{pod.createdDate}</span>
                </div>
              </div>
            </div>

            {/* Actions: Favorite, Delete, Play */}
            <div className="flex items-center gap-2 self-end sm:self-auto">
              <button
                type="button"
                onClick={() => toggleFavorite(pod.id)}
                className={`p-2 border-2 border-slate-900 shadow-[1.5px_1.5px_0px_#0F172A] transition-transform active:translate-x-0.5 ${
                  pod.isFavorite ? 'bg-pink-200 text-pink-700' : 'bg-white text-slate-400 hover:text-pink-600'
                }`}
                title="Favorite"
              >
                <Heart className="w-4 h-4 fill-current" />
              </button>

              <button
                type="button"
                onClick={() => deletePodcast(pod.id)}
                className="p-2 bg-white hover:bg-red-100 text-slate-400 hover:text-red-600 border-2 border-slate-900 shadow-[1.5px_1.5px_0px_#0F172A] transition-transform active:translate-x-0.5"
                title="Delete"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              <PixelButton
                variant="purple"
                onClick={() => handlePlayPodcast(pod)}
                className="text-[10px] py-1.5 px-3"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                PLAY
              </PixelButton>
            </div>
          </div>
        ))}
      </div>

      {visibleCount < podcasts.length && (
        <div className="text-center pt-2">
          <PixelButton
            variant="default"
            onClick={() => setVisibleCount(prev => prev + 3)}
          >
            LOAD MORE PODCASTS
          </PixelButton>
        </div>
      )}
    </PixelCard>
  );
};

export default RecentPodcastsSection;
