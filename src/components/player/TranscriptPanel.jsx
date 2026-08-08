import React from 'react';
import PixelCard from '../pixel/PixelCard';
import PixelButton from '../pixel/PixelButton';
import { Bookmark, Download, Share2, Mic, CheckCircle } from 'lucide-react';
import mockData from '../../data/mockData.json';

const TranscriptPanel = ({ 
  transcript = [], 
  currentTime = 0, 
  activeVoice, 
  onChangeVoice,
  onBookmark,
  onDownload,
  onShare
}) => {
  return (
    <PixelCard className="space-y-4">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b-2 border-slate-900 pb-3">
        {/* Voice Selector */}
        <div className="flex items-center gap-2">
          <Mic className="w-5 h-5 text-violet-700" />
          <span className="font-pixel-heading text-xs text-slate-900">NARRATOR VOICE:</span>
          <select 
            value={activeVoice}
            onChange={(e) => onChangeVoice(e.target.value)}
            className="font-pixel-body font-bold text-sm bg-violet-100 border-2 border-slate-900 px-3 py-1 text-violet-950 focus:outline-none shadow-[2px_2px_0px_#0F172A]"
          >
            {mockData.voices.map((v) => (
              <option key={v.id} value={v.name}>
                {v.name} ({v.accent} • {v.trait})
              </option>
            ))}
          </select>
        </div>

        {/* Action Buttons: Bookmark, Download, Share */}
        <div className="flex items-center gap-2">
          <PixelButton variant="default" onClick={onBookmark} className="text-xs py-1.5 px-3">
            <Bookmark className="w-4 h-4 text-pink-600" />
            <span>BOOKMARK</span>
          </PixelButton>

          <PixelButton variant="default" onClick={onDownload} className="text-xs py-1.5 px-3">
            <Download className="w-4 h-4 text-emerald-600" />
            <span>DOWNLOAD</span>
          </PixelButton>

          <PixelButton variant="default" onClick={onShare} className="text-xs py-1.5 px-3">
            <Share2 className="w-4 h-4 text-sky-600" />
            <span>SHARE</span>
          </PixelButton>
        </div>
      </div>

      {/* Synchronized Highlighted Transcript */}
      <div className="space-y-3 max-h-72 overflow-y-auto pr-2">
        <span className="font-pixel-heading text-xs text-slate-700 block">
          LIVE TRANSCRIPT:
        </span>

        {transcript.map((line, idx) => {
          const isHighlighted = 
            currentTime >= line.time && 
            (idx === transcript.length - 1 || currentTime < transcript[idx + 1].time);

          return (
            <div
              key={idx}
              className={`p-3 border-2 border-slate-900 transition-all ${
                isHighlighted
                  ? 'bg-amber-100 border-amber-600 text-slate-950 shadow-[3px_3px_0px_#78350F] -translate-y-0.5 font-bold'
                  : 'bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="font-pixel-heading text-[10px] bg-slate-200 border border-slate-800 px-1.5 py-0.5 text-slate-800">
                  {Math.floor(line.time / 60)}:{(line.time % 60).toString().padStart(2, '0')}
                </span>
                {isHighlighted && (
                  <span className="font-pixel-heading text-[9px] text-amber-700 flex items-center gap-1">
                    <CheckCircle className="w-3 h-3 text-amber-600" /> NOW PLAYING
                  </span>
                )}
              </div>
              <p className="font-pixel-body text-sm leading-relaxed">{line.text}</p>
            </div>
          );
        })}
      </div>
    </PixelCard>
  );
};

export default TranscriptPanel;
