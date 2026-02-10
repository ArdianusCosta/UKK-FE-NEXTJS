'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, Trash2, AlertTriangle, UserCheck, Shield, Mail, Calendar } from 'lucide-react';
import Link from 'next/link';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';

interface DeleteUserPageProps {
  params: {
    id: string;
  };
}

export default function DeleteUserPage({ params }: DeleteUserPageProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userData, setUserData] = useState<any>(null);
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

    // Simulate fetching user data
    const fetchUserData = async () => {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Mock data
        const mockUser = {
          id: params.id,
          name: 'Ahmad Supriadi',
          email: 'ahmad.supriadi@sipinjam.com',
          username: 'ahmad.supriadi',
          role: 'Admin',
          status: 'active',
          lastLogin: '2024-03-10 14:30:00',
          createdAt: '2024-01-15',
          permissions: ['create', 'read', 'update', 'manage_alat', 'manage_peminjaman', 'manage_pengembalian'],
          avatar: '/api/placeholder/40/40',
        };
        
        setUserData(mockUser);
      } catch (error) {
        console.error('Error fetching user data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserData();
  }, [params.id]);

  const handleDelete = async () => {
    setIsDeleting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Deleting user:', params.id);
      alert('User berhasil dihapus!');
      
      // Redirect to users list
      window.location.href = '/users';
      
    } catch (error) {
      console.error('Error deleting user:', error);
      alert('Gagal menghapus user. Silakan coba lagi.');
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
              <p className="dark:text-gray-400 text-gray-600">Memuat data user...</p>
            </div>
          </main>
        </div>
      </div>
    );
  }

  if (!userData) {
    return (
      <div className="flex h-screen dark:bg-zinc-950 bg-white">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="flex flex-1 flex-col overflow-hidden">
          <Header onMenuClick={() => setSidebarOpen(true)} />
          <main className="flex-1 overflow-y-auto dark:bg-zinc-950 bg-white flex items-center justify-center">
            <div className="text-center">
              <AlertTriangle className="h-12 w-12 dark:text-gray-500 text-gray-400 mx-auto mb-4" />
              <h2 className="text-xl font-semibold dark:text-white text-gray-900 mb-2">User Tidak Ditemukan</h2>
              <p className="dark:text-gray-400 text-gray-600 mb-4">User yang Anda cari tidak ditemukan atau sudah dihapus.</p>
              <Link href="/users">
                <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                  Kembali ke Daftar User
                </button>
              </Link>
            </div>
          </main>
        </div>
      </div>
    );
  }

  const getRoleBadge = (role: string) => {
    const colors: Record<string, string> = {
      'Super Admin': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      'Admin': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      'Operator': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'Member': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'Maintenance': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      'Viewer': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
    };
    
    return colors[role] || colors['Member'];
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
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
              <Link href="/users">
                <button className="flex items-center gap-2 px-3 py-2 dark:bg-zinc-800 bg-gray-100 dark:text-white text-gray-900 rounded-lg hover:dark:bg-zinc-700 hover:bg-gray-200 transition-colors">
                  <ArrowLeft className="h-4 w-4" />
                  <span className="hidden sm:inline">Kembali</span>
                </button>
              </Link>
              <div className="space-y-1">
                <h1 className="text-3xl font-bold dark:text-white text-gray-900">Hapus User</h1>
                <p className="dark:text-gray-400 text-gray-600">Konfirmasi penghapusan user ini</p>
              </div>
            </div>

            {/* Warning Alert */}
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
                <div className="space-y-2">
                  <h3 className="font-semibold text-red-900 dark:text-red-100">Peringatan: Tindakan Tidak Dapat Dibatalkan</h3>
                  <p className="text-red-700 dark:text-red-300 text-sm">
                    Menghapus user ini akan menghapus semua data terkait termasuk riwayat peminjaman, 
                    pengembalian, dan semua akses ke sistem. User tidak akan bisa login kembali.
                  </p>
                </div>
              </div>
            </div>

            {/* User Details */}
            <div className="dark:bg-zinc-900 bg-white dark:border-red-900/20 border-gray-200 rounded-lg p-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden dark:bg-zinc-800 bg-gray-100 flex-shrink-0">
                  <img 
                    src={userData.avatar} 
                    alt={userData.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-semibold dark:text-white text-gray-900 mb-2">{userData.name}</h2>
                  <div className="space-y-1 text-sm dark:text-gray-300 text-gray-600">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 dark:text-gray-400 text-gray-500" />
                      <span>{userData.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <UserCheck className="h-4 w-4 dark:text-gray-400 text-gray-500" />
                      <span>@{userData.username}</span>
                    </div>
                    <p><span className="font-medium">Status:</span> 
                      <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                        userData.status === 'active' 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                          : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                      }`}>
                        {userData.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t dark:border-red-900/20 border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                    <Shield className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div>
                    <p className="text-sm dark:text-gray-400 text-gray-500">Role</p>
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${getRoleBadge(userData.role)}`}>
                      {userData.role}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                    <Shield className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="text-sm dark:text-gray-400 text-gray-500">Jumlah Permission</p>
                    <p className="text-lg font-semibold dark:text-white text-gray-900">{userData.permissions.length} permission</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                    <Calendar className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm dark:text-gray-400 text-gray-500">Terakhir Login</p>
                    <p className="text-lg font-semibold dark:text-white text-gray-900">{formatDate(userData.lastLogin.split(' ')[0])}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                    <UserCheck className="h-5 w-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm dark:text-gray-400 text-gray-500">Bergabung Sejak</p>
                    <p className="text-lg font-semibold dark:text-white text-gray-900">{formatDate(userData.createdAt)}</p>
                  </div>
                </div>
              </div>

              {/* Permissions List */}
              <div className="mt-6">
                <h3 className="text-sm font-medium dark:text-white text-gray-900 mb-3">Permissions yang Akan Hilang:</h3>
                <div className="space-y-2">
                  {userData.permissions.map((permission: string, index: number) => (
                    <div key={index} className="flex items-center gap-2 px-3 py-2 dark:bg-zinc-800 bg-gray-50 rounded-lg">
                      <div className="w-2 h-2 rounded-full bg-red-500"></div>
                      <span className="text-sm dark:text-gray-300 text-gray-700">{permission}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-6 border-t dark:border-red-900/20 border-gray-200">
              <Link href="/users">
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
                    <span>Hapus User</span>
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
