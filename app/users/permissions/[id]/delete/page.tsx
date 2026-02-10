'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, Trash2, AlertTriangle, Key, Folder, Users } from 'lucide-react';
import Link from 'next/link';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';

interface DeletePermissionPageProps {
  params: {
    id: string;
  };
}

export default function DeletePermissionPage({ params }: DeletePermissionPageProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [permissionData, setPermissionData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const htmlElement = document.documentElement;

    if (savedTheme === 'dark') {
      htmlElement.classList.add('dark');
    } else if (savedTheme === 'light') {
      htmlElement.classList.remove('dark');
    } else {
      htmlElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }

    // Simulate fetching permission data
    const fetchPermissionData = async () => {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Mock data
        const mockPermission = {
          id: params.id,
          name: 'create_peminjaman',
          displayName: 'Create Peminjaman',
          description: 'Membuat transaksi peminjaman',
          module: 'Peminjaman',
          category: 'Transaction',
          status: 'active',
          roles: ['Admin', 'Operator', 'Member'],
          createdAt: '2024-01-17',
        };
        
        setPermissionData(mockPermission);
      } catch (error) {
        console.error('Error fetching permission data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPermissionData();
  }, [params.id]);

  const handleDelete = async () => {
    setIsDeleting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Deleting permission:', params.id);
      alert('Permission berhasil dihapus!');
      
      // Redirect to permissions list
      window.location.href = '/users/permissions';
      
    } catch (error) {
      console.error('Error deleting permission:', error);
      alert('Gagal menghapus permission. Silakan coba lagi.');
    } finally {
      setIsDeleting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-screen dark:bg-zinc-950 bg-white">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="flex flex-1 flex-col overflow-hidden">
          <Header onMenuClick={() => setSidebarOpen(true)} />
          <main className="flex-1 overflow-y-auto dark:bg-zinc-950 bg-white flex items-center justify-center">
            <div className="text-center">
              <div className="w-8 h-8 border-2 border-red-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="dark:text-gray-400 text-gray-600">Memuat data permission...</p>
            </div>
          </main>
        </div>
      </div>
    );
  }

  if (!permissionData) {
    return (
      <div className="flex h-screen dark:bg-zinc-950 bg-white">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="flex flex-1 flex-col overflow-hidden">
          <Header onMenuClick={() => setSidebarOpen(true)} />
          <main className="flex-1 overflow-y-auto dark:bg-zinc-950 bg-white flex items-center justify-center">
            <div className="text-center">
              <AlertTriangle className="h-12 w-12 dark:text-gray-500 text-gray-400 mx-auto mb-4" />
              <h2 className="text-xl font-semibold dark:text-white text-gray-900 mb-2">Permission Tidak Ditemukan</h2>
              <p className="dark:text-gray-400 text-gray-600 mb-4">Permission yang Anda cari tidak ditemukan atau sudah dihapus.</p>
              <Link href="/users/permissions">
                <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                  Kembali ke Daftar Permission
                </button>
              </Link>
            </div>
          </main>
        </div>
      </div>
    );
  }

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'CRUD': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'Management': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'Transaction': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      'Reporting': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      'View': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
    };
    return colors[category] || colors['CRUD'];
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
          <div className="space-y-6 px-4 py-6 md:px-6 lg:px-8 max-w-4xl mx-auto">
            {/* Header Section */}
            <div className="flex items-center gap-4">
              <Link href="/users/permissions">
                <button className="flex items-center gap-2 px-3 py-2 dark:bg-zinc-800 bg-gray-100 dark:text-white text-gray-900 rounded-lg hover:dark:bg-zinc-700 hover:bg-gray-200 transition-colors">
                  <ArrowLeft className="h-4 w-4" />
                  <span className="hidden sm:inline">Kembali</span>
                </button>
              </Link>
              <div className="space-y-1">
                <h1 className="text-3xl font-bold dark:text-white text-gray-900">Hapus Permission</h1>
                <p className="dark:text-gray-400 text-gray-600">Konfirmasi penghapusan permission ini</p>
              </div>
            </div>

            {/* Warning Alert */}
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
                <div className="space-y-2">
                  <h3 className="font-semibold text-red-900 dark:text-red-100">Peringatan: Tindakan Tidak Dapat Dibatalkan</h3>
                  <p className="text-red-700 dark:text-red-300 text-sm">
                    Menghapus permission ini akan menghapus permission dari semua role yang menggunakannya.
                    Pengguna yang memiliki permission ini akan kehilangan akses ke fitur terkait.
                  </p>
                </div>
              </div>
            </div>

            {/* Permission Details */}
            <div className="dark:bg-zinc-900 bg-white dark:border-red-900/20 border-gray-200 rounded-lg p-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                  <Key className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-semibold dark:text-white text-gray-900 mb-2">{permissionData.displayName}</h2>
                  <div className="space-y-1 text-sm dark:text-gray-300 text-gray-600">
                    <p><span className="font-medium">Nama Permission:</span> {permissionData.name}</p>
                    <p><span className="font-medium">Deskripsi:</span> {permissionData.description}</p>
                    <p><span className="font-medium">Status:</span> 
                      <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                        permissionData.status === 'active' 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                          : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                      }`}>
                        {permissionData.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t dark:border-red-900/20 border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                    <Folder className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="text-sm dark:text-gray-400 text-gray-500">Module</p>
                    <p className="text-lg font-semibold dark:text-white text-gray-900">{permissionData.module}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                    <Users className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div>
                    <p className="text-sm dark:text-gray-400 text-gray-500">Jumlah Role</p>
                    <p className="text-lg font-semibold dark:text-white text-gray-900">{permissionData.roles.length} role</p>
                  </div>
                </div>
              </div>

              {/* Category Badge */}
              <div className="mt-6">
                <h3 className="text-sm font-medium dark:text-white text-gray-900 mb-3">Kategori Permission</h3>
                <div className={`px-3 py-1 rounded-full text-sm font-medium inline-block ${getCategoryColor(permissionData.category)}`}>
                  {permissionData.category}
                </div>
              </div>

              {/* Roles List */}
              <div className="mt-6">
                <h3 className="text-sm font-medium dark:text-white text-gray-900 mb-3">Role yang Akan Terpengaruh:</h3>
                <div className="space-y-2">
                  {permissionData.roles.map((role: string, index: number) => (
                    <div key={index} className="flex items-center gap-2 px-3 py-2 dark:bg-zinc-800 bg-gray-50 rounded-lg">
                      <div className="w-2 h-2 rounded-full bg-red-500"></div>
                      <span className="text-sm dark:text-gray-300 text-gray-700">{role}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-6 border-t dark:border-red-900/20 border-gray-200">
              <Link href="/users/permissions">
                <button
                  type="button"
                  disabled={isDeleting}
                  className="px-6 py-2 dark:bg-zinc-800 bg-gray-100 dark:text-white text-gray-900 rounded-lg hover:dark:bg-zinc-700 hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Batal
                </button>
              </Link>
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="flex items-center gap-2 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors shadow-[0_0_15px_rgba(220,38,38,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isDeleting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Menghapus...</span>
                  </>
                ) : (
                  <>
                    <Trash2 className="h-4 w-4" />
                    <span>Hapus Permission</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
