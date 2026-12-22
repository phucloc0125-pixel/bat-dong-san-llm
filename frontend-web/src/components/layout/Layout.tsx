import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { useThemeSettings } from '../../contexts/ThemeSettingsContext';
import { ThemeSettingsModal } from './ThemeSettingsModal';
import { ProfileAvatarModal } from './ProfileAvatarModal';

export const Layout: React.FC = () => {
  const { bgImage, bgOpacity } = useThemeSettings();

  return (
    <div className="flex min-h-screen text-slate-100 relative bg-[#070A12] overflow-x-hidden">
      {/* Dynamic Background Image Layer */}
      {bgImage && (
        <div
          className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat transition-all duration-700 pointer-events-none"
          style={{ backgroundImage: `url(${bgImage})` }}
        />
      )}

      {/* Dark Overlay Layer with adjustable opacity */}
      <div
        className="fixed inset-0 z-0 pointer-events-none transition-all duration-300"
        style={{
          backgroundColor: '#070A12',
          opacity: bgImage ? bgOpacity / 100 : 1,
        }}
      />

      {/* Background Pattern Grid */}
      <div className="fixed inset-0 z-0 bg-pattern opacity-100 pointer-events-none" />

      {/* Main App Layout */}
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 relative">
        <Header />
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>

      {/* Theme & Wallpaper Customization Modal */}
      <ThemeSettingsModal />

      {/* User Profile & Avatar Modal */}
      <ProfileAvatarModal />
    </div>
  );
};
