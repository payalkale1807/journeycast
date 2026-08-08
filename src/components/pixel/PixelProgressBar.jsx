import React from 'react';

const PixelProgressBar = ({ current, max, color = 'purple', height = 'h-4' }) => {
  const percent = Math.min(100, Math.max(0, Math.round((current / max) * 100)));

  const getColorClass = () => {
    switch (color) {
      case 'gold': return 'bg-amber-400';
      case 'mint': return 'bg-emerald-400';
      case 'purple': default: return 'bg-violet-500';
    }
  };

  return (
    <div className={`w-full pixel-progress-bg ${height} relative rounded-none`}>
      <div 
        className={`h-full pixel-progress-fill ${getColorClass()}`} 
        style={{ width: `${percent}%` }}
      />
    </div>
  );
};

export default PixelProgressBar;
