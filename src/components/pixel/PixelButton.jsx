import React from 'react';

const PixelButton = ({ 
  children, 
  variant = 'default', 
  onClick, 
  className = '', 
  disabled = false,
  type = 'button'
}) => {
  const getVariantClass = () => {
    switch (variant) {
      case 'gold': return 'pixel-btn-gold';
      case 'purple': return 'pixel-btn-purple';
      case 'mint': return 'pixel-btn-mint';
      default: return 'pixel-btn';
    }
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`pixel-btn ${getVariantClass()} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {children}
    </button>
  );
};

export default PixelButton;
