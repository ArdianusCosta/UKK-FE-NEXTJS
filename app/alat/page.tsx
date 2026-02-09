'use client';

import { useState, useEffect } from 'react';
import { Plus, Search, Filter, Download } from 'lucide-react';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { AlatTable } from '@/components/AlatTable';
import { AlatFormDialog } from '@/components/AlatFormDialog';
import { DeleteConfirmDialog } from '@/components/DeleteConfirmDialog';

export default function AlatPeminjaman() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [editingAlat, setEditingAlat] = useState(null);
  const [deletingAlat, setDeletingAlat] = useState(null);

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

  const handleAddAlat = () => {
    setEditingAlat(null);
    setIsFormOpen(true);
  };

  const handleEditAlat = (alat) => {
    setEditingAlat(alat);
    setIsFormOpen(true);
  };

  const handleDeleteAlat = (alat) => {
    setDeletingAlat(alat);
    setIsDeleteOpen(true);
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setEditingAlat(null);
  };

  const handleDeleteClose = () => {
    setIsDeleteOpen(false);
    setDeletingAlat(null);
  };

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
                <h1 className="text-3xl font-bold dark:text-white text-gray-900">Alat Peminjaman</h1>
                <p className="dark:text-gray-400 text-gray-600">Kelola inventaris alat yang tersedia untuk dipinjam</p>
              </div>
              
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-4 py-2 dark:bg-zinc-800 bg-gray-100 dark:text-white text-gray-900 rounded-lg hover:dark:bg-zinc-700 hover:bg-gray-200 transition-colors">
                  <Download className="h-4 w-4" />
                  <span className="hidden sm:inline">Export</span>
                </button>
                <button 
                  onClick={handleAddAlat}
                  className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors shadow-[0_0_15px_rgba(220,38,38,0.3)]"
                >
                  <Plus className="h-4 w-4" />
                  <span>Tambah Alat</span>
                </button>
              </div>
            </div>

            {/* Search and Filter Section */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center gap-2 dark:bg-zinc-900 bg-gray-100 rounded-lg px-4 py-2 dark:border-red-900/20 border-gray-300 border flex-1 max-w-md">
                <Search className="h-4 w-4 dark:text-gray-400 text-gray-500" />
                <input
                  type="text"
                  placeholder="Cari alat..."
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

            {/* Alat Table Section */}
            <div className="pt-4">
              <AlatTable 
                searchValue={searchValue}
                onEdit={handleEditAlat}
                onDelete={handleDeleteAlat}
              />
            </div>
          </div>
        </main>
      </div>

      {/* Form Dialog */}
      <AlatFormDialog 
        isOpen={isFormOpen}
        onClose={handleFormClose}
        editingAlat={editingAlat}
      />

      {/* Delete Confirmation Dialog */}
      <DeleteConfirmDialog 
        isOpen={isDeleteOpen}
        onClose={handleDeleteClose}
        item={deletingAlat}
        itemType="alat"
      />
    </div>
  );
}
