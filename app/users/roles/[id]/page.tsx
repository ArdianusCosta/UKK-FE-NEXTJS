'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, Edit, Shield, Users, Settings, Check, X } from 'lucide-react';
import Link from 'next/link';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';

interface ViewRolePageProps {
  params: {
    id: string;
  };
}

export default function ViewRolePage({ params }: ViewRolePageProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [roleData, setRoleData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    displayName: '',
    description: '',
    status: 'active',
    permissions: [] as string[],
  });

  const [availablePermissions] = useState([
    { id: 'create', name: 'Create', description: 'Membuat data baru', category: 'CRUD' },
    { id: 'read', name: 'Read', description: 'Melihat data', category: 'CRUD' },
    { id: 'update', name: 'Update', description: 'Mengubah data yang ada', category: 'CRUD' },
    { id: 'delete', name: 'Delete', description: 'Menghapus data', category: 'CRUD' },
    { id: 'manage_users', name: 'Manage Users', description: 'Mengelola data pengguna', category: 'Management' },
    { id: 'manage_roles', name: 'Manage Roles', description: 'Mengelola role dan hak akses', category: 'Management' },
    { id: 'manage_permissions', name: 'Manage Permissions', description: 'Mengelola permission sistem', category: 'Management' },
    { id: 'manage_alat', name: 'Manage Alat', description: 'Mengelola data alat', category: 'Management' },
    { id: 'create_peminjaman', name: 'Create Peminjaman', description: 'Membuat transaksi peminjaman', category: 'Transaction' },
    { id: 'create_pengembalian', name: 'Create Pengembalian', description: 'Membuat transaksi pengembalian', category: 'Transaction' },
    { id: 'view_laporan', name: 'View Laporan', description: 'Melihat laporan sistem', category: 'Reporting' },
    { id: 'update_alat_status', name: 'Update Alat Status', description: 'Mengubah status alat', category: 'Management' },
    { id: 'create_maintenance', name: 'Create Maintenance', description: 'Membuat jadwal maintenance', category: 'Management' },
    { id: 'view_status', name: 'View Status', description: 'Melihat status peminjaman', category: 'View' },
    { id: 'read_limited', name: 'Read Limited', description: 'Akses baca terbatas', category: 'View' },
  ]);

  const [isSubmitting, setIsSubmitting] = useState(false);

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

    // Simulate fetching role data
    const fetchRoleData = async () => {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Mock data
        const mockRole = {
          id: params.id,
          name: 'operator',
          displayName: 'Operator',
          description: 'Melakukan peminjaman dan pengembalian alat',
          status: 'active',
          userCount: 8,
          permissions: ['read', 'create_peminjaman', 'create_pengembalian', 'view_laporan'],
          createdAt: '2024-01-17',
          updatedAt: '2024-03-10',
        };
        
        setRoleData(mockRole);
        setFormData({
          name: mockRole.name,
          displayName: mockRole.displayName,
          description: mockRole.description,
          status: mockRole.status,
          permissions: mockRole.permissions,
        });
      } catch (error) {
        console.error('Error fetching role data:', error);
        showToast('Gagal memuat data role', 'error');
      } finally {
        setIsLoading(false);
      }
    };

    fetchRoleData();
  }, [params.id]);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `fixed top-4 right-4 z-50 px-4 py-3 rounded-lg shadow-lg transform transition-all duration-300 translate-x-full ${
      type === 'success' ? 'bg-green-500 text-white' :
      type === 'error' ? 'bg-red-500 text-white' :
      'bg-blue-500 text-white'
    }`;
    toast.innerHTML = `
      <div class="flex items-center gap-2">
        ${type === 'success' ? '<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>' :
          type === 'error' ? '<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"></path></svg>' :
          '<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"></path></svg>'}
        <span>${message}</span>
      </div>
    `;
    
    document.body.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
      toast.classList.remove('translate-x-full');
      toast.classList.add('translate-x-0');
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
      toast.classList.add('translate-x-full');
      setTimeout(() => {
        document.body.removeChild(toast);
      }, 300);
    }, 3000);
  };

  const handleEditToggle = () => {
    if (isEditing) {
      // Reset form data
      if (roleData) {
        setFormData({
          name: roleData.name,
          displayName: roleData.displayName,
          description: roleData.description,
          status: roleData.status,
          permissions: roleData.permissions,
        });
      }
    }
    setIsEditing(!isEditing);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePermissionToggle = (permissionId: string) => {
    setFormData(prev => ({
      ...prev,
      permissions: prev.permissions.includes(permissionId)
        ? prev.permissions.filter(p => p !== permissionId)
        : [...prev.permissions, permissionId]
    }));
  };

  const handleSave = async () => {
    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log('Updated role data:', formData);
      
      // Update roleData with new values
      setRoleData(prev => ({
        ...prev,
        ...formData,
        updatedAt: new Date().toISOString().split('T')[0],
      }));
      
      setIsEditing(false);
      showToast('Role berhasil diperbarui!', 'success');
      
    } catch (error) {
      console.error('Error updating role:', error);
      showToast('Gagal memperbarui role. Silakan coba lagi.', 'error');
    } finally {
      setIsSubmitting(false);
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
              <p className="dark:text-gray-400 text-gray-600">Memuat data role...</p>
            </div>
          </main>
        </div>
      </div>
    );
  }

  if (!roleData) {
    return (
      <div className="flex h-screen dark:bg-zinc-950 bg-white">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="flex flex-1 flex-col overflow-hidden">
          <Header onMenuClick={() => setSidebarOpen(true)} />
          <main className="flex-1 overflow-y-auto dark:bg-zinc-950 bg-white flex items-center justify-center">
            <div className="text-center">
              <X className="h-12 w-12 dark:text-gray-500 text-gray-400 mx-auto mb-4" />
              <h2 className="text-xl font-semibold dark:text-white text-gray-900 mb-2">Role Tidak Ditemukan</h2>
              <p className="dark:text-gray-400 text-gray-600 mb-4">Role yang Anda cari tidak ditemukan.</p>
              <Link href="/users/roles">
                <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                  Kembali ke Daftar Role
                </button>
              </Link>
            </div>
          </main>
        </div>
      </div>
    );
  }

  const groupedPermissions = availablePermissions.reduce((acc, permission) => {
    if (!acc[permission.category]) {
      acc[permission.category] = [];
    }
    acc[permission.category].push(permission);
    return acc;
  }, {} as Record<string, typeof availablePermissions>);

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
              <Link href="/users/roles">
                <button className="flex items-center gap-2 px-3 py-2 dark:bg-zinc-800 bg-gray-100 dark:text-white text-gray-900 rounded-lg hover:dark:bg-zinc-700 hover:bg-gray-200 transition-colors">
                  <ArrowLeft className="h-4 w-4" />
                  <span className="hidden sm:inline">Kembali</span>
                </button>
              </Link>
              <div className="flex-1">
                <h1 className="text-3xl font-bold dark:text-white text-gray-900">Detail Role</h1>
                <p className="dark:text-gray-400 text-gray-600">Informasi lengkap dan konfigurasi role</p>
              </div>
              <button
                onClick={handleEditToggle}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                {isEditing ? (
                  <>
                    <X className="h-4 w-4" />
                    <span>Batal</span>
                  </>
                ) : (
                  <>
                    <Edit className="h-4 w-4" />
                    <span>Edit</span>
                  </>
                )}
              </button>
            </div>

            {/* Role Details */}
            <div className="dark:bg-zinc-900 bg-white dark:border-red-900/20 border-gray-200 rounded-lg p-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center flex-shrink-0">
                  <Shield className="h-8 w-8 text-red-600 dark:text-red-400" />
                </div>
                <div className="flex-1">
                  {isEditing ? (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium dark:text-white text-gray-900 mb-1">Nama Role</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 dark:bg-zinc-800 bg-white dark:border-red-900/20 border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none dark:text-white text-gray-900"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium dark:text-white text-gray-900 mb-1">Display Name</label>
                        <input
                          type="text"
                          name="displayName"
                          value={formData.displayName}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 dark:bg-zinc-800 bg-white dark:border-red-900/20 border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none dark:text-white text-gray-900"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium dark:text-white text-gray-900 mb-1">Deskripsi</label>
                        <textarea
                          name="description"
                          value={formData.description}
                          onChange={handleInputChange}
                          rows={2}
                          className="w-full px-3 py-2 dark:bg-zinc-800 bg-white dark:border-red-900/20 border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none dark:text-white text-gray-900 resize-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium dark:text-white text-gray-900 mb-1">Status</label>
                        <select
                          name="status"
                          value={formData.status}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 dark:bg-zinc-800 bg-white dark:border-red-900/20 border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none dark:text-white text-gray-900"
                        >
                          <option value="active">Aktif</option>
                          <option value="inactive">Tidak Aktif</option>
                        </select>
                      </div>
                    </div>
                  ) : (
                    <>
                      <h2 className="text-xl font-semibold dark:text-white text-gray-900 mb-2">{roleData.displayName}</h2>
                      <div className="space-y-1 text-sm dark:text-gray-300 text-gray-600">
                        <p><span className="font-medium">Nama Role:</span> {roleData.name}</p>
                        <p><span className="font-medium">Deskripsi:</span> {roleData.description}</p>
                        <p><span className="font-medium">Status:</span> 
                          <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                            roleData.status === 'active' 
                              ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                              : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                          }`}>
                            {roleData.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
                          </span>
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t dark:border-red-900/20 border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                    <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm dark:text-gray-400 text-gray-500">Jumlah User</p>
                    <p className="text-lg font-semibold dark:text-white text-gray-900">{roleData.userCount} user</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                    <Shield className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="text-sm dark:text-gray-400 text-gray-500">Jumlah Permission</p>
                    <p className="text-lg font-semibold dark:text-white text-gray-900">{roleData.permissions.length} permission</p>
                  </div>
                </div>
              </div>

              {/* Permissions */}
              <div className="mt-6">
                <h3 className="text-sm font-medium dark:text-white text-gray-900 mb-3">Permissions</h3>
                {isEditing ? (
                  <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                    {Object.entries(groupedPermissions).map(([category, permissions]) => (
                      <div key={category} className="space-y-2">
                        <h4 className="text-sm font-medium dark:text-red-400 text-red-600">{category}</h4>
                        <div className="space-y-2">
                          {permissions.map((permission) => (
                            <label
                              key={permission.id}
                              className="flex items-start gap-3 p-3 dark:bg-zinc-800/50 bg-gray-50 rounded-lg cursor-pointer hover:dark:bg-zinc-800 hover:bg-gray-100 transition-colors"
                            >
                              <input
                                type="checkbox"
                                checked={formData.permissions.includes(permission.id)}
                                onChange={() => handlePermissionToggle(permission.id)}
                                className="mt-1 w-4 h-4 text-red-600 dark:bg-zinc-700 bg-white border-gray-300 rounded focus:ring-red-500"
                              />
                              <div className="flex-1">
                                <div className="font-medium dark:text-white text-gray-900 text-sm">
                                  {permission.name}
                                </div>
                                <div className="dark:text-gray-400 text-gray-500 text-xs">
                                  {permission.description}
                                </div>
                              </div>
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-2">
                    {roleData.permissions.map((permission: string, index: number) => (
                      <div key={index} className="flex items-center gap-2 px-3 py-2 dark:bg-zinc-800 bg-gray-50 rounded-lg">
                        <Check className="h-4 w-4 text-green-600 dark:text-green-400" />
                        <span className="text-sm dark:text-gray-300 text-gray-700">{permission}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Save Button */}
              {isEditing && (
                <div className="flex items-center justify-end gap-3 pt-6 border-t dark:border-red-900/20 border-gray-200">
                  <button
                    onClick={handleEditToggle}
                    className="px-6 py-2 dark:bg-zinc-800 bg-gray-100 dark:text-white text-gray-900 rounded-lg hover:dark:bg-zinc-700 hover:bg-gray-200 transition-colors"
                  >
                    Batal
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={isSubmitting}
                    className="flex items-center gap-2 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors shadow-[0_0_15px_rgba(220,38,38,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Menyimpan...</span>
                      </>
                    ) : (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Simpan Perubahan</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
