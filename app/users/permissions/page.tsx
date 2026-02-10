'use client';

import { useState, useEffect } from 'react';
import { Plus, Search, Filter, Download, Key } from 'lucide-react';
import Link from 'next/link';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import PermissionTable from '@/components/PermissionTable';

export default function PermissionManagement() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const htmlElement = document.documentElement;

    if (savedTheme === 'dark') {
      htmlElement.classList.add('dark');
    } else if (savedTheme === 'light') {
      htmlElement.classList.remove('dark');
    } else {
      // Default to dark mode
      htmlElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
  }, []);

  return (
    <div className="flex h-screen dark:bg-zinc-950 bg-white">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <Header onMenuClick={() => setSidebarOpen(true)} />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto dark:bg-zinc-950 bg-white">
          <div className="space-y-6 px-4 py-6 md:px-6 lg:px-8">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold dark:text-white text-gray-900">Manajemen Permissions</h1>
                <p className="dark:text-gray-400 text-gray-600">Kelola hak akses spesifik untuk setiap fitur sistem</p>
              </div>
              
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-4 py-2 dark:bg-zinc-800 bg-gray-100 dark:text-white text-gray-900 rounded-lg hover:dark:bg-zinc-700 hover:bg-gray-200 transition-colors">
                  <Download className="h-4 w-4" />
                  <span className="hidden sm:inline">Export</span>
                </button>
                <Link href="/users/permissions/tambah">
                  <button className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors shadow-[0_0_15px_rgba(220,38,38,0.3)]">
                    <Plus className="h-4 w-4" />
                    <span>Tambah Permission</span>
                  </button>
                </Link>
              </div>
            </div>

            {/* Search and Filter Section */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center gap-2 dark:bg-zinc-900 bg-gray-100 rounded-lg px-4 py-2 dark:border-red-900/20 border-gray-300 border flex-1 max-w-md">
                <Search className="h-4 w-4 dark:text-gray-400 text-gray-500" />
                <input
                  type="text"
                  placeholder="Cari permission..."
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  className="bg-transparent outline-none text-sm dark:text-white text-gray-900 dark:placeholder-gray-500 placeholder-gray-400 w-full"
                />
              </div>
              
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 px-4 py-2 dark:bg-zinc-800 bg-gray-100 dark:text-white text-gray-900 rounded-lg hover:dark:bg-zinc-700 hover:bg-gray-200 transition-colors">
                  <Filter className="h-4 w-4" />
                  <span className="hidden sm:inline">Filter</span>
                </button>
              </div>
            </div>

            {/* Permission Table Section */}
            <div className="pt-4">
              <PermissionTable 
                searchValue={searchValue}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
