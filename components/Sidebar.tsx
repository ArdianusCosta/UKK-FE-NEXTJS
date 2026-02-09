'use client';

import { useState, useEffect } from 'react';
import { X, Home, Package, Users, BarChart3, Settings } from 'lucide-react';
import Link from 'next/link';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [currentPath, setCurrentPath] = useState('/');

  useEffect(() => {
    setCurrentPath(window.location.pathname);
  }, []);

  const menuItems = [
    { icon: Home, label: 'Dashboard', href: '/' },
    { icon: Package, label: 'Alat Peminjaman', href: '/alat' },
    { icon: Users, label: 'Member', href: '#' },
    { icon: BarChart3, label: 'Laporan', href: '#' },
    { icon: Settings, label: 'Pengaturan', href: '#' },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-full sm:w-64
          dark:bg-gradient-to-b dark:from-red-950 dark:to-red-900
          bg-white dark:border-r dark:border-red-800
          border-r border-gray-200 transition-transform duration-300 ease-out z-50 lg:relative lg:translate-x-0 ${
            isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        {/* Close Button (Mobile) */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-2 hover:bg-red-800 lg:hidden"
        >
          <X className="h-5 w-5 dark:text-white" />
        </button>

        {/* Logo/Title */}
        <div className="border-b dark:border-red-800 border-gray-200 px-6 py-8">
          <h1 className="text-xl font-bold dark:text-red-100 text-gray-900">
            SPA Tools
          </h1>
          <p className="text-xs dark:text-red-200 text-gray-500 mt-1">
            Sistem Peminjaman Alat
          </p>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-2 px-4 py-6">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = currentPath === item.href;
            return (
              <Link
                key={index}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-200 ${
                  isActive
                    ? 'bg-red-700 text-white shadow-[0_0_15px_rgba(220,38,38,0.3)]'
                    : 'dark:text-red-200 dark:hover:bg-red-800 dark:hover:text-white text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer Info */}
        <div className="absolute bottom-0 left-0 right-0 border-t dark:border-red-800 dark:bg-gradient-to-t dark:from-red-900 dark:to-red-950 bg-white px-6 py-4">
          <p className="text-xs dark:text-red-200 text-gray-400">
            © 2024 SPA Tools. All rights reserved.
          </p>
        </div>
      </aside>
    </>
  );
}
