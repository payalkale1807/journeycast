import React from 'react';

const PixelAvatar = ({ size = 48, className = '' }) => {
  return (
    <div 
      className={`relative inline-block border-2 border-slate-900 bg-amber-100 shadow-[2px_2px_0px_#0F172A] ${className}`}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Hair */}
        <rect x="6" y="2" width="12" height="4" fill="#5B21B6" />
        <rect x="4" y="4" width="16" height="4" fill="#5B21B6" />
        {/* Face */}
        <rect x="5" y="8" width="14" height="8" fill="#FED7AA" />
        {/* Eyes */}
        <rect x="8" y="10" width="2" height="3" fill="#1E293B" />
        <rect x="14" y="10" width="2" height="3" fill="#1E293B" />
        {/* Cheeks */}
        <rect x="6" y="12" width="2" height="1" fill="#F472B6" />
        <rect x="16" y="12" width="2" height="1" fill="#F472B6" />
        {/* Smile */}
        <rect x="10" y="14" width="4" height="1" fill="#991B1B" />
        {/* Shirt / Scarf */}
        <rect x="4" y="16" width="16" height="6" fill="#059669" />
        <rect x="8" y="16" width="8" height="2" fill="#FACC15" />
      </svg>
    </div>
  );
};

export const PixelRobotAvatar = ({ size = 48 }) => (
  <div 
    className="relative inline-block border-2 border-slate-900 bg-slate-800 shadow-[2px_2px_0px_#0F172A]"
    style={{ width: size, height: size }}
  >
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Antenna */}
      <rect x="11" y="1" width="2" height="3" fill="#94A3B8" />
      <rect x="10" y="0" width="4" height="2" fill="#EF4444" />
      {/* Head */}
      <rect x="4" y="4" width="16" height="12" fill="#38BDF8" />
      <rect x="3" y="6" width="18" height="8" fill="#38BDF8" />
      {/* Screen */}
      <rect x="6" y="6" width="12" height="7" fill="#0F172A" />
      {/* Eyes */}
      <rect x="8" y="8" width="2" height="2" fill="#34D399" />
      <rect x="14" y="8" width="2" height="2" fill="#34D399" />
      {/* Mouth */}
      <rect x="9" y="11" width="6" height="1" fill="#34D399" />
      {/* Body */}
      <rect x="6" y="16" width="12" height="8" fill="#64748B" />
      <rect x="10" y="17" width="4" height="4" fill="#FACC15" />
    </svg>
  </div>
);

export default PixelAvatar;
