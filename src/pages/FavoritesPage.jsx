import React from 'react';
import PixelCard from '../components/pixel/PixelCard';
import PixelButton from '../components/pixel/PixelButton';
import { useApp } from '../context/AppContext';
import { Heart, Play, Trash2, ShieldCheck, Brain, Database, Scroll } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FavoritesPage = () => {
  const { podcasts, toggleFavorite, deletePodcast, setSelectedPodcast } = useApp();
  const favorites = podcasts.filter(p => p.isFavorite);
  const navigate = useNavigate();

  const getThumbnailIcon = (type) => {
    switch (type) {
      case 'shield': return <ShieldCheck className="w-6 h-6 text-emerald-600" />;
      case 'brain': return <Brain className="w-6 h-6 text-pink-600" />;
      case 'database': return <Database className="w-6 h-6 text-sky-600" />;
      case 'scroll': default: return <Scroll className="w-6 h-6 text-amber-600" />;
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto select-none">
      <div className="flex items-center gap-3 bg-white border-3 border-slate-900 p-4 shadow-[4px_4px_0px_#0F172A]">
        <div className="p-2 bg-pink-500 border border-slate-900 text-white">
          <Heart className="w-6 h-6 fill-current" />
        </div>
        <div>
          <h1 className="font-pixel-heading text-lg text-slate-900">FAVORITES VAULT</h1>
          <p className="font-pixel-body font-bold text-xs text-slate-600">
            Your saved and bookmarked AI learning podcasts
          </p>
        </div>
      </div>

      {favorites.length === 0 ? (
        <PixelCard className="p-8 text-center space-y-3">
          <Heart className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="font-pixel-heading text-sm text-slate-700">NO FAVORITES SAVED YET</h3>
          <p className="font-pixel-body text-xs text-slate-500">
            Click the heart icon on any podcast card to save it into your vault!
          </p>
        </PixelCard>
      ) : (
        <PixelCard className="space-y-3">
          {favorites.map((pod) => (
            <div
              key={pod.id}
              className="bg-slate-50 border-2 border-slate-900 p-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 shadow-[2px_2px_0px_#0F172A]"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white border-2 border-slate-900 flex items-center justify-center">
                  {getThumbnailIcon(pod.thumbnail)}
                </div>
                <div>
                  <h3 className="font-pixel-heading text-xs text-slate-900">{pod.title}</h3>
                  <div className="flex items-center gap-2 font-pixel-body text-xs text-slate-600 mt-1">
                    <span>{pod.style}</span>
                    <span>•</span>
                    <span>{pod.duration}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleFavorite(pod.id)}
                  className="p-2 bg-pink-200 text-pink-700 border-2 border-slate-900"
                >
                  <Heart className="w-4 h-4 fill-current" />
                </button>
                <button
                  onClick={() => deletePodcast(pod.id)}
                  className="p-2 bg-white text-slate-400 border-2 border-slate-900 hover:text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <PixelButton
                  variant="purple"
                  onClick={() => {
                    setSelectedPodcast(pod);
                    navigate('/player');
                  }}
                  className="text-xs py-1.5 px-3"
                >
                  <Play className="w-3.5 h-3.5 fill-current" /> PLAY
                </PixelButton>
              </div>
            </div>
          ))}
        </PixelCard>
      )}
    </div>
  );
};

export default FavoritesPage;
