import React from 'react';

const PixelLandscape = ({ className = '', height = 'h-52' }) => {
  return (
    <div className={`relative w-full overflow-hidden bg-sky-200 border-b-4 border-slate-900 ${height} ${className}`}>
      {/* Sky Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-200 via-indigo-100 to-amber-50"></div>

      {/* Floating Animated Clouds */}
      <div className="absolute top-3 left-0 w-full pointer-events-none overflow-hidden h-16">
        <div className="animate-cloud-slow absolute left-0 top-1 opacity-90">
          <svg width="64" height="24" viewBox="0 0 32 12" fill="#FFFFFF">
            <rect x="6" y="2" width="20" height="8" fill="#FFFFFF" />
            <rect x="2" y="4" width="28" height="6" fill="#FFFFFF" />
            <rect x="8" y="0" width="12" height="4" fill="#FFFFFF" />
          </svg>
        </div>
        <div className="animate-cloud-fast absolute left-1/3 top-4 opacity-80">
          <svg width="48" height="18" viewBox="0 0 32 12" fill="#FFFFFF">
            <rect x="6" y="2" width="20" height="8" fill="#FFFFFF" />
            <rect x="2" y="4" width="28" height="6" fill="#FFFFFF" />
          </svg>
        </div>
      </div>

      {/* Flying Pixel Birds */}
      <div className="absolute top-6 left-12 animate-bird pointer-events-none z-10">
        <svg width="18" height="10" viewBox="0 0 9 5" fill="#3B82F6">
          <rect x="0" y="2" width="2" height="1" />
          <rect x="2" y="1" width="2" height="1" />
          <rect x="4" y="2" width="1" height="1" />
          <rect x="5" y="1" width="2" height="1" />
          <rect x="7" y="2" width="2" height="1" />
        </svg>
      </div>

      {/* Distant Mountain Peaks */}
      <div className="absolute bottom-10 left-0 right-0 flex justify-around items-end opacity-90">
        <svg width="180" height="90" viewBox="0 0 100 50" fill="#A5B4FC">
          <polygon points="0,50 40,10 80,50" />
          <polygon points="40,10 50,20 30,20" fill="#E0E7FF" />
        </svg>
        <svg width="240" height="110" viewBox="0 0 100 50" fill="#818CF8">
          <polygon points="10,50 50,5 90,50" />
          <polygon points="50,5 60,18 40,18" fill="#FFFFFF" />
        </svg>
        <svg width="160" height="70" viewBox="0 0 100 50" fill="#C7D2FE">
          <polygon points="20,50 60,20 100,50" />
        </svg>
      </div>

      {/* Pixel Castle in the distance */}
      <div className="absolute bottom-12 right-16 z-10">
        <svg width="80" height="64" viewBox="0 0 40 32" fill="#E2E8F0">
          {/* Main Keep */}
          <rect x="12" y="10" width="16" height="22" fill="#CBD5E1" stroke="#334155" strokeWidth="1" />
          {/* Towers */}
          <rect x="6" y="6" width="7" height="26" fill="#94A3B8" stroke="#334155" strokeWidth="1" />
          <rect x="27" y="6" width="7" height="26" fill="#94A3B8" stroke="#334155" strokeWidth="1" />
          {/* Roof Cones */}
          <polygon points="6,6 9.5,0 13,6" fill="#6366F1" />
          <polygon points="27,6 30.5,0 34,6" fill="#6366F1" />
          {/* Windows & Gate */}
          <rect x="17" y="22" width="6" height="10" fill="#1E293B" />
          <rect x="9" y="10" width="2" height="4" fill="#1E293B" />
          <rect x="29" y="10" width="2" height="4" fill="#1E293B" />
          {/* Flag */}
          <rect x="9.5" y="-4" width="1" height="5" fill="#334155" />
          <polygon points="10.5,-4 16,-2 10.5,0" fill="#EF4444" />
        </svg>
      </div>

      {/* Cherry Blossom Tree (Swaying) */}
      <div className="absolute bottom-8 right-44 z-20 animate-sway">
        <svg width="56" height="64" viewBox="0 0 28 32">
          {/* Trunk */}
          <rect x="12" y="18" width="4" height="14" fill="#78350F" />
          {/* Pink Foliage */}
          <circle cx="14" cy="12" r="10" fill="#F472B6" />
          <circle cx="10" cy="14" r="7" fill="#F472B6" />
          <circle cx="18" cy="14" r="7" fill="#F472B6" />
          <circle cx="14" cy="8" r="6" fill="#FBCFE8" />
        </svg>
      </div>

      {/* River Flowing */}
      <div className="absolute bottom-0 right-1/4 w-32 h-14 z-10">
        <svg width="100%" height="100%" viewBox="0 0 100 40">
          <path d="M 0 40 Q 30 20 60 25 T 100 0 L 100 40 Z" fill="#38BDF8" />
          <path d="M 10 35 Q 35 22 65 28" stroke="#E0F2FE" strokeWidth="2" strokeDasharray="4 2" />
        </svg>
      </div>

      {/* Foreground Hills & Waving Grass */}
      <div className="absolute bottom-0 inset-x-0 h-10 bg-emerald-400 border-t-2 border-slate-900 z-20">
        <div className="flex justify-between items-center px-4 h-full">
          {/* Flowers */}
          <div className="flex gap-4 items-center">
            <span className="text-xs">🌸</span>
            <span className="text-xs">🌼</span>
            <div className="w-2 h-4 bg-emerald-600 animate-wave-grass"></div>
            <span className="text-xs">🌷</span>
          </div>
          <div className="flex gap-6 items-center">
            <div className="w-2 h-5 bg-emerald-600 animate-wave-grass"></div>
            <span className="text-xs">🌻</span>
            <div className="w-2 h-4 bg-emerald-600 animate-wave-grass"></div>
            <span className="text-xs">🌸</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PixelLandscape;
