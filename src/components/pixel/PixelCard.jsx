import React from 'react';

const PixelCard = ({ children, variant = 'default', className = '', onClick }) => {
  const getVariantClass = () => {
    switch (variant) {
      case 'gold': return 'pixel-card-gold';
      case 'purple': return 'pixel-card-purple';
      case 'mint': return 'pixel-card-mint';
      default: return 'pixel-card';
    }
  };

  return (
    <div 
      onClick={onClick}
      className={`pixel-card ${getVariantClass()} p-4 ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {/* Decorative Pixel Corners */}
      <div className="absolute top-0 left-0 w-1.5 h-1.5 bg-slate-900"></div>
      <div className="absolute top-0 right-0 w-1.5 h-1.5 bg-slate-900"></div>
      <div className="absolute bottom-0 left-0 w-1.5 h-1.5 bg-slate-900"></div>
      <div className="absolute bottom-0 right-0 w-1.5 h-1.5 bg-slate-900"></div>

      {children}
    </div>
  );
};

export default PixelCard;
