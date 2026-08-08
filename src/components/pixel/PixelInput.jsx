import React from 'react';

const PixelInput = ({ 
  value, 
  onChange, 
  placeholder, 
  icon: Icon, 
  className = '', 
  type = 'text',
  onKeyDown
}) => {
  return (
    <div className={`relative w-full ${className}`}>
      <input
        type={type}
        value={value}
        onChange={onChange}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        className="pixel-input pr-12 text-slate-800 font-pixel-body font-semibold"
      />
      {Icon && (
        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-600">
          <Icon className="w-6 h-6" />
        </div>
      )}
    </div>
  );
};

export default PixelInput;
