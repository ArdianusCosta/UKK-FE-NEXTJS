'use client';

import { Menu, Search, Bell, MessageSquare, User, Moon, Sun, LogOut, Settings, ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/contexts/ToastContext';

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const [searchValue, setSearchValue] = useState('');
  const [isDark, setIsDark] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const { success, error } = useToast();

  useEffect(() => {
    const htmlElement = document.documentElement;
    const isDarkMode = htmlElement.classList.contains('dark');
    setIsDark(isDarkMode);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isProfileDropdownOpen && !(event.target as Element).closest('.profile-dropdown')) {
        setIsProfileDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isProfileDropdownOpen]);

  const toggleDarkMode = () => {
    const htmlElement = document.documentElement;
    if (isDark) {
      htmlElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      htmlElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  const handleLogout = () => {
    // Simulate logout
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    success('Logout Berhasil', 'Anda telah berhasil logout');
    
    // Redirect to login page (simulated)
    setTimeout(() => {
      window.location.href = '/login';
    }, 1000);
  };

  const handleSettings = () => {
    // Navigate to settings page
    window.location.href = '/pengaturan';
  };

  return (
    <header className="sticky top-0 z-40 border-b dark:border-red-900/30 border-gray-200 dark:bg-black/80 bg-white/95 backdrop-blur-md">
      <div className="flex items-center justify-between gap-4 px-4 py-4 md:px-6 lg:px-8">
        {/* Left Section */}
        <div className="flex items-center gap-4 flex-1">
          {/* Hamburger Menu (Mobile) */}
          <button
            onClick={onMenuClick}
            className="rounded-lg p-2 dark:hover:bg-zinc-800 hover:bg-gray-100 transition-colors lg:hidden"
          >
            <Menu className="h-5 w-5 dark:text-white text-gray-900" />
          </button>

          {/* Search Bar (Hidden on small mobile, visible on tablet+) */}
          <div className="hidden sm:flex items-center gap-2 dark:bg-zinc-900 bg-gray-100 rounded-lg px-4 py-2 dark:border-red-900/20 border-gray-300 border flex-1 max-w-md">
            <Search className="h-4 w-4 dark:text-gray-400 text-gray-500" />
            <input
              type="text"
              placeholder="Cari alat..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="bg-transparent outline-none text-sm dark:text-white text-gray-900 dark:placeholder-gray-500 placeholder-gray-400 w-full"
            />
          </div>
        </div>

        {/* Right Section - Icons */}
        <div className="flex items-center gap-2 md:gap-4">
          {/* Theme Toggle */}
          <button
            onClick={toggleDarkMode}
            className="rounded-lg p-2 dark:hover:bg-zinc-800 hover:bg-gray-100 transition-colors dark:text-white text-gray-900"
          >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          {/* Notification Icon */}
          <button className="relative rounded-lg p-2 dark:hover:bg-zinc-800 hover:bg-gray-100 transition-colors dark:text-white text-gray-900">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1 right-1 h-2 w-2 bg-red-600 rounded-full shadow-[0_0_6px_rgba(220,38,38,0.6)]" />
          </button>

          {/* Message Icon */}
          <button className="rounded-lg p-2 dark:hover:bg-zinc-800 hover:bg-gray-100 transition-colors dark:text-white text-gray-900 hidden sm:block">
            <MessageSquare className="h-5 w-5" />
          </button>

          {/* Profile Avatar with Dropdown */}
          <div className="relative profile-dropdown">
            <button
              onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
              className="flex items-center gap-2 rounded-lg px-3 py-2 dark:hover:bg-zinc-800 hover:bg-gray-100 transition-colors dark:border-red-900/30 border-gray-300 border"
            >
              <div className="h-6 w-6 rounded-full bg-gradient-to-br from-red-600 to-red-700 flex items-center justify-center">
                <User className="h-3.5 w-3.5 text-white" />
              </div>
              <span className="text-sm font-medium dark:text-white text-gray-900 hidden sm:inline">Admin</span>
              <ChevronDown className="h-4 w-4 dark:text-white text-gray-900" />
            </button>

            {/* Dropdown Menu */}
            {isProfileDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-lg shadow-lg dark:bg-zinc-900 bg-white border dark:border-red-900/20 border-gray-200 z-50">
                <div className="py-1">
                  <button
                    onClick={handleSettings}
                    className="flex items-center gap-2 w-full px-4 py-2 text-sm dark:text-white text-gray-900 hover:dark:bg-zinc-800 hover:bg-gray-100 transition-colors"
                  >
                    <Settings className="h-4 w-4" />
                    Pengaturan
                  </button>
                  <div className="border-t dark:border-red-900/20 border-gray-200 my-1" />
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 w-full px-4 py-2 text-sm dark:text-red-400 text-red-600 hover:dark:bg-zinc-800 hover:bg-gray-100 transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
