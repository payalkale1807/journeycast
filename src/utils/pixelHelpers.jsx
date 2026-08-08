import React from 'react';
import { 
  Brain, ShieldCheck, Cpu, Sparkles, Utensils, Scroll, 
  Coins, Rocket, Film, BookOpen, Mic, Pencil, Zap, MapPin, 
  Flame, Trophy, Compass, Music, Play, Pause, SkipForward, SkipBack,
  Heart, Trash2, Settings, User, Sparkle, RefreshCw, Download, Share2, Bookmark
} from 'lucide-react';

export const getTopicIcon = (iconName, className = "w-5 h-5") => {
  switch (iconName) {
    case 'Brain': return <Brain className={className} />;
    case 'ShieldCheck': return <ShieldCheck className={className} />;
    case 'Cpu': return <Cpu className={className} />;
    case 'Sparkles': return <Sparkles className={className} />;
    case 'Utensils': return <Utensils className={className} />;
    case 'Scroll': return <Scroll className={className} />;
    case 'Coins': return <Coins className={className} />;
    case 'Rocket': return <Rocket className={className} />;
    default: return <Sparkles className={className} />;
  }
};

export const getStyleIcon = (iconName, className = "w-5 h-5") => {
  switch (iconName) {
    case 'Film': return <Film className={className} />;
    case 'BookOpen': return <BookOpen className={className} />;
    case 'Mic': return <Mic className={className} />;
    case 'Pencil': return <Pencil className={className} />;
    case 'Zap': return <Zap className={className} />;
    default: return <BookOpen className={className} />;
  }
};

export const getAchievementIcon = (iconName, className = "w-6 h-6") => {
  switch (iconName) {
    case 'MapPin': return <MapPin className={className} />;
    case 'BookOpen': return <BookOpen className={className} />;
    case 'Flame': return <Flame className={className} />;
    case 'Compass': return <Compass className={className} />;
    case 'Trophy': return <Trophy className={className} />;
    default: return <Trophy className={className} />;
  }
};

export const PixelCoinSVG = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="2" width="8" height="12" fill="#FACC15" />
    <rect x="2" y="4" width="12" height="8" fill="#FACC15" />
    <rect x="5" y="3" width="6" height="10" fill="#FEF08A" />
    <rect x="6" y="5" width="4" height="6" fill="#CA8A04" />
    <rect x="7" y="6" width="2" height="4" fill="#FEF08A" />
    <rect x="4" y="2" width="8" height="1" fill="#78350F" />
    <rect x="4" y="13" width="8" height="1" fill="#78350F" />
    <rect x="2" y="4" width="1" height="8" fill="#78350F" />
    <rect x="13" y="4" width="1" height="8" fill="#78350F" />
  </svg>
);

export const PixelChestSVG = ({ unlocked = true, size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Chest Body */}
    <rect x="2" y="10" width="20" height="12" fill="#78350F" stroke="#1E293B" strokeWidth="2" />
    <rect x="4" y="12" width="16" height="8" fill="#92400E" />
    {/* Metal Trim */}
    <rect x="2" y="10" width="20" height="3" fill="#FACC15" stroke="#1E293B" strokeWidth="1" />
    <rect x="10" y="13" width="4" height="4" fill={unlocked ? "#34D399" : "#FACC15"} stroke="#1E293B" strokeWidth="1" />
    {/* Lid */}
    <path d="M2 10 L4 5 L20 5 L22 10 Z" fill="#B45309" stroke="#1E293B" strokeWidth="2" />
  </svg>
);
