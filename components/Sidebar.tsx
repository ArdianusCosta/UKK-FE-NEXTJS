'use client';

import { useState, useEffect } from 'react';
import { X, Home, Package, Users, BarChart3, Settings, ArrowRight, RotateCcw, Ticket, Shield, Key, UserCheck, Database } from 'lucide-react';
import Link from 'next/link';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [currentPath, setCurrentPath] = useState('/');
  const [alatMenuOpen, setAlatMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [masterDataMenuOpen, setMasterDataMenuOpen] = useState(false);

  useEffect(() => {
    setCurrentPath(window.location.pathname);
  }, []);

  const menuItems = [
    { icon: Home, label: 'Dashboard', href: '/' },
    { 
      icon: Package, 
      label: 'Alat Peminjaman', 
      href: '/alat',
      hasSubmenu: true,
      submenuItems: [
        { icon: Package, label: 'Data Alat', href: '/alat' },
        { icon: RotateCcw, label: 'Pengembalian', href: '/pengembalian' },
      ]
    },
    { 
      icon: Database, 
      label: 'Master Data', 
      href: '/master-data',
      hasSubmenu: true,
      submenuItems: [
        { icon: Package, label: 'Kategori Alat', href: '/master-data/kategori-alat' },
      ]
    },
    { 
      icon: Users, 
      label: 'Manajemen User', 
      href: '/users',
      hasSubmenu: true,
      submenuItems: [
        { icon: UserCheck, label: 'User Access', href: '/users' },
        { icon: Shield, label: 'Roles', href: '/users/roles' },
        { icon: Key, label: 'Permissions', href: '/users/permissions' },
      ]
    },
    { icon: Users, label: 'Member', href: '/member' },
    { icon: BarChart3, label: 'Laporan', href: '/laporan' },
    { icon: Ticket, label: 'Tiket', href: '/tiket' },
    { icon: Settings, label: 'Pengaturan', href: '/pengaturan' },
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
          className="absolute right-4 top-4 rounded-lg p-2 dark:hover:bg-red-800 hover:bg-gray-200 lg:hidden"
        >
          <X className="h-5 w-5 dark:text-white" />
        </button>

        {/* Logo/Title */}
        <div className="border-b dark:border-red-800 border-gray-200 px-6 py-8">
          <h1 className="text-xl font-bold dark:text-red-100 text-gray-900">
            SiPinjam
          </h1>
          <p className="text-xs dark:text-red-200 text-gray-500 mt-1">
            Sistem Peminjaman Alat
          </p>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-2 px-4 py-6">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = currentPath === item.href || (item.href === '/' && currentPath === '/');
            const isSubmenuActive = item.submenuItems?.some(subItem => currentPath === subItem.href);
            const isUserMenu = item.label === 'Manajemen User';
            const isMasterDataMenu = item.label === 'Master Data';
            const menuOpen = isUserMenu ? userMenuOpen : isMasterDataMenu ? masterDataMenuOpen : alatMenuOpen;
            const setMenuOpen = isUserMenu ? setUserMenuOpen : isMasterDataMenu ? setMasterDataMenuOpen : setAlatMenuOpen;
            
            return (
              <div key={index}>
                {item.hasSubmenu ? (
                  <button
                    onClick={() => {
                      setMenuOpen(!menuOpen);
                    }}
                    className={`w-full flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-200 ${
                      isActive || isSubmenuActive
                        ? 'bg-red-700 text-white shadow-[0_0_15px_rgba(220,38,38,0.3)]'
                        : 'dark:text-red-200 dark:hover:bg-red-800 dark:hover:text-white text-gray-600 hover:bg-gray-200 hover:text-gray-900'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="text-sm font-medium flex-1 text-left">{item.label}</span>
                    <ArrowRight 
                      className={`h-4 w-4 transition-transform duration-200 ${
                        menuOpen ? 'rotate-90' : ''
                      }`} 
                    />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => onClose()}
                    className={`flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-200 ${
                      isActive
                        ? 'bg-red-700 text-white shadow-[0_0_15px_rgba(220,38,38,0.3)]'
                        : 'dark:text-red-200 dark:hover:bg-red-800 dark:hover:text-white text-gray-600 hover:bg-gray-200 hover:text-gray-900'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </Link>
                )}
                
                {/* Submenu */}
                {item.hasSubmenu && menuOpen && (
                  <div className="ml-4 mt-1 space-y-1">
                    {item.submenuItems.map((subItem, subIndex) => {
                      const SubIcon = subItem.icon;
                      const isSubActive = currentPath === subItem.href;
                      
                      return (
                        <Link
                          key={subIndex}
                          href={subItem.href}
                          onClick={() => {
                            setMenuOpen(false);
                            onClose();
                          }}
                          className={`flex items-center gap-3 rounded-lg px-4 py-2 transition-all duration-200 ${
                            isSubActive
                              ? 'bg-red-600 text-white'
                              : 'dark:text-red-300 dark:hover:bg-red-800 dark:hover:text-white text-gray-500 hover:bg-gray-200 hover:text-gray-900'
                          }`}
                        >
                          <SubIcon className="h-4 w-4" />
                          <span className="text-sm">{subItem.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Footer Info */}
        <div className="absolute bottom-0 left-0 right-0 border-t dark:border-red-800 dark:bg-gradient-to-t dark:from-red-900 dark:to-red-950 bg-white px-6 py-4">
          <p className="text-xs dark:text-red-200 text-gray-400">
            © 2024 SiPinjam. All rights reserved.
          </p>
        </div>
      </aside>
    </>
  );
}
