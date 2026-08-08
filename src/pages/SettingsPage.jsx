import React from 'react';
import PixelCard from '../components/pixel/PixelCard';
import PixelButton from '../components/pixel/PixelButton';
import { Settings, User, Volume2, Bell, Save } from 'lucide-react';
import { useApp } from '../context/AppContext';

const SettingsPage = () => {
  const { user, showNotification } = useApp();

  const handleSave = () => {
    showNotification('Explorer preferences saved successfully! 💾', 'success');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto select-none">
      <div className="flex items-center gap-3 bg-white border-3 border-slate-900 p-4 shadow-[4px_4px_0px_#0F172A]">
        <div className="p-2 bg-slate-800 border border-slate-900 text-white">
          <Settings className="w-6 h-6" />
        </div>
        <div>
          <h1 className="font-pixel-heading text-lg text-slate-900">SETTINGS & PREFERENCES</h1>
          <p className="font-pixel-body font-bold text-xs text-slate-600">
            Customize audio narrator settings, explorer profile, and UI preferences
          </p>
        </div>
      </div>

      <PixelCard className="space-y-6">
        {/* Profile Settings */}
        <div className="space-y-3">
          <h3 className="font-pixel-heading text-xs text-slate-900 flex items-center gap-2 border-b-2 border-slate-900 pb-2">
            <User className="w-4 h-4 text-violet-700" />
            <span>EXPLORER PROFILE</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-pixel-body text-xs font-bold text-slate-700">Explorer Name</label>
              <input
                type="text"
                defaultValue={user.name}
                className="pixel-input text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="font-pixel-body text-xs font-bold text-slate-700">Title</label>
              <input
                type="text"
                defaultValue={user.title}
                className="pixel-input text-sm"
              />
            </div>
          </div>
        </div>

        {/* Audio Defaults */}
        <div className="space-y-3">
          <h3 className="font-pixel-heading text-xs text-slate-900 flex items-center gap-2 border-b-2 border-slate-900 pb-2">
            <Volume2 className="w-4 h-4 text-emerald-700" />
            <span>AUDIO & NARRATION</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-pixel-body text-xs font-bold text-slate-700">Default Narrator Voice</label>
              <select className="pixel-input text-sm font-pixel-body font-bold">
                <option>Professor Sage (Scholarly)</option>
                <option>Aria Spark (Upbeat)</option>
                <option>Captain Jax (Adventurous)</option>
                <option>Luna Echo (Cozy)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-pixel-body text-xs font-bold text-slate-700">Default Playback Speed</label>
              <select className="pixel-input text-sm font-pixel-body font-bold">
                <option>1.0x (Normal)</option>
                <option>1.25x (Fast)</option>
                <option>1.5x (Speedy)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="pt-2 flex justify-end">
          <PixelButton variant="gold" onClick={handleSave}>
            <Save className="w-4 h-4" /> SAVE PREFERENCES
          </PixelButton>
        </div>
      </PixelCard>
    </div>
  );
};

export default SettingsPage;
