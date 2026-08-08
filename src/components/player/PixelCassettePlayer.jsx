import React from 'react';
import { Play, Pause, RotateCcw, RotateCw, Volume2, FastForward } from 'lucide-react';
import PixelButton from '../pixel/PixelButton';

const PixelCassettePlayer = ({ 
  isPlaying, 
  onTogglePlay, 
  currentTime, 
  durationSec, 
  playbackRate, 
  onChangeSpeed,
  podcast 
}) => {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const progressPercent = Math.min(100, (currentTime / (durationSec || 200)) * 100);

  return (
    <div className="bg-slate-800 border-4 border-slate-950 p-6 shadow-[6px_6px_0px_#0F172A] relative text-white space-y-6">
      {/* Screw Details */}
      <div className="absolute top-2 left-2 w-2 h-2 bg-slate-400 border border-slate-900 rounded-full"></div>
      <div className="absolute top-2 right-2 w-2 h-2 bg-slate-400 border border-slate-900 rounded-full"></div>
      <div className="absolute bottom-2 left-2 w-2 h-2 bg-slate-400 border border-slate-900 rounded-full"></div>
      <div className="absolute bottom-2 right-2 w-2 h-2 bg-slate-400 border border-slate-900 rounded-full"></div>

      {/* Cassette Tape Window */}
      <div className="bg-amber-100 border-4 border-slate-900 p-4 shadow-[inset_3px_3px_0px_#92400E] flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left Spinning Tape Reel */}
        <div className="flex items-center gap-4">
          <div className={`w-16 h-16 bg-slate-900 border-4 border-amber-600 rounded-full flex items-center justify-center ${isPlaying ? 'animate-reel-spin' : ''}`}>
            <div className="w-6 h-6 bg-amber-300 border-2 border-slate-900 rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-slate-900 rounded-full"></div>
            </div>
          </div>
          <div className="hidden sm:block text-slate-800 font-pixel-heading text-xs">
            SIDE A
          </div>
        </div>

        {/* Center Label */}
        <div className="bg-white border-2 border-slate-900 p-3 text-center flex-1 max-w-sm shadow-[2px_2px_0px_#0F172A]">
          <span className="font-pixel-heading text-[10px] bg-violet-600 text-white px-2 py-0.5 border border-slate-900 inline-block mb-1">
            JOURNEYCAST HI-FI
          </span>
          <h2 className="font-pixel-heading text-xs text-slate-900 truncate">
            {podcast?.title || 'Cyber Security Basics'}
          </h2>
          <p className="font-pixel-body text-xs font-bold text-slate-600">
            {podcast?.topic} • {podcast?.voice || 'Professor Sage'}
          </p>
        </div>

        {/* Right Spinning Tape Reel */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:block text-slate-800 font-pixel-heading text-xs">
            STEREO
          </div>
          <div className={`w-16 h-16 bg-slate-900 border-4 border-amber-600 rounded-full flex items-center justify-center ${isPlaying ? 'animate-reel-spin' : ''}`}>
            <div className="w-6 h-6 bg-amber-300 border-2 border-slate-900 rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-slate-900 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Playback Progress Bar */}
      <div className="space-y-1">
        <div className="flex justify-between font-pixel-heading text-xs text-amber-300">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(durationSec || 2700)}</span>
        </div>
        <div className="w-full h-4 bg-slate-950 border-2 border-amber-400 relative overflow-hidden">
          <div 
            className="h-full bg-amber-400" 
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Cassette Deck Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        {/* Speed Controls */}
        <div className="flex items-center gap-1 bg-slate-900 p-1 border-2 border-slate-700">
          <span className="font-pixel-heading text-[10px] text-amber-400 px-1">SPEED</span>
          {[0.75, 1.0, 1.25, 1.5, 2.0].map((rate) => (
            <button
              key={rate}
              onClick={() => onChangeSpeed(rate)}
              className={`font-pixel-heading text-[10px] px-2 py-1 border border-slate-700 ${
                playbackRate === rate ? 'bg-amber-400 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {rate}x
            </button>
          ))}
        </div>

        {/* Main Transport Buttons */}
        <div className="flex items-center gap-3">
          <PixelButton variant="default" className="p-2.5">
            <RotateCcw className="w-4 h-4" />
          </PixelButton>

          <PixelButton 
            variant="gold" 
            onClick={onTogglePlay} 
            className="px-6 py-2.5 text-sm"
          >
            {isPlaying ? (
              <>
                <Pause className="w-5 h-5 fill-current" /> PAUSE
              </>
            ) : (
              <>
                <Play className="w-5 h-5 fill-current" /> PLAY
              </>
            )}
          </PixelButton>

          <PixelButton variant="default" className="p-2.5">
            <RotateCw className="w-4 h-4" />
          </PixelButton>
        </div>
      </div>
    </div>
  );
};

export default PixelCassettePlayer;
