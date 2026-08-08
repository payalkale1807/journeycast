import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import PixelCassettePlayer from '../components/player/PixelCassettePlayer';
import TranscriptPanel from '../components/player/TranscriptPanel';
import PixelButton from '../components/pixel/PixelButton';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PlayerPage = () => {
  const { selectedPodcast, showNotification } = useApp();
  const navigate = useNavigate();

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1.0);
  const [activeVoice, setActiveVoice] = useState(selectedPodcast?.voice || 'Professor Sage');

  useEffect(() => {
    let timer;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= 60) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000 / playbackRate);
    }
    return () => clearInterval(timer);
  }, [isPlaying, playbackRate]);

  const handleTogglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleBookmark = () => {
    showNotification('Podcast saved to your bookmarks! 🔖', 'success');
  };

  const handleDownload = () => {
    showNotification('Downloading high quality pixel audio file... 💾', 'info');
  };

  const handleShare = () => {
    showNotification('Podcast link copied to clipboard! 🔗', 'info');
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6 select-none">
      {/* Back Button */}
      <div>
        <PixelButton 
          variant="default"
          onClick={() => navigate('/')}
          className="text-xs"
        >
          <ArrowLeft className="w-4 h-4" /> BACK TO DASHBOARD
        </PixelButton>
      </div>

      {/* Retro Pixel Cassette Player Component */}
      <PixelCassettePlayer
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        currentTime={currentTime}
        durationSec={selectedPodcast?.durationSec || 2700}
        playbackRate={playbackRate}
        onChangeSpeed={setPlaybackRate}
        podcast={selectedPodcast}
      />

      {/* Live Synchronized Transcript Panel */}
      <TranscriptPanel
        transcript={selectedPodcast?.transcript || []}
        currentTime={currentTime}
        activeVoice={activeVoice}
        onChangeVoice={setActiveVoice}
        onBookmark={handleBookmark}
        onDownload={handleDownload}
        onShare={handleShare}
      />
    </div>
  );
};

export default PlayerPage;
