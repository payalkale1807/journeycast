import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, History, Heart, Trophy, Settings, Mic, Sparkles 
} from 'lucide-react';
import PixelAvatar from '../pixel/PixelAvatar';

const LeftSidebar = () => {
  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'History', path: '/history', icon: History },
    { name: 'Favorites', path: '/favorites', icon: Heart },
    { name: 'Achievements', path: '/achievements', icon: Trophy },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-slate-50 border-r-4 border-slate-900 flex flex-col justify-between h-screen sticky top-0 z-30 select-none">
      {/* Top Header & Logo */}
      <div className="p-4">
        <div className="flex items-center gap-3 p-3 bg-violet-100 border-3 border-slate-900 shadow-[3px_3px_0px_#0F172A] mb-6">
          <div className="bg-violet-600 p-2 border-2 border-slate-900 text-yellow-300 animate-bounce-subtle">
            <Mic className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-1">
              <h1 className="font-pixel-heading text-sm text-violet-900 tracking-wider">JOURNEYCAST</h1>
              <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
            </div>
            <p className="font-pixel-body text-xs font-semibold text-violet-700">AI Learning Podcast</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 font-pixel-heading text-xs transition-all border-2 border-slate-900 ${
                    isActive
                      ? 'bg-violet-400 text-slate-950 shadow-[3px_3px_0px_#0F172A] translate-x-1'
                      : 'bg-white text-slate-700 hover:bg-violet-50 hover:shadow-[2px_2px_0px_#0F172A]'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom Cliff Explorer Mascot & Speech Bubble */}
      <div className="p-4 bg-violet-50 border-t-3 border-slate-900">
        {/* Speech Bubble */}
        <div className="relative bg-white border-2 border-slate-900 p-3 mb-3 shadow-[2px_2px_0px_#0F172A]">
          <p className="font-pixel-body text-xs font-bold text-slate-800 text-center leading-snug">
            "Let's learn something awesome!"
          </p>
          {/* Bubble Arrow */}
          <div className="absolute -bottom-2 left-6 w-3 h-3 bg-white border-r-2 border-b-2 border-slate-900 rotate-45"></div>
        </div>

        {/* Explorer on Cliff Graphic */}
        <div className="relative pt-2 flex justify-between items-end">
          {/* Explorer Avatar */}
          <div className="animate-bounce-subtle">
            <PixelAvatar size={44} />
          </div>

          {/* Cliff Edge Graphic */}
          <div className="w-24 h-10 bg-amber-800 border-2 border-slate-900 relative">
            <div className="w-full h-3 bg-emerald-500 border-b-2 border-slate-900"></div>
            <div className="absolute bottom-1 left-2 text-[10px] text-amber-200 font-pixel-heading">CLIFF</div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default LeftSidebar;
