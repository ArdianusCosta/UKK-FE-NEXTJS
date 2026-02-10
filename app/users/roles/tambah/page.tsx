'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, Save, X, Shield, Users, Settings } from 'lucide-react';
import Link from 'next/link';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';

export default function AddRole() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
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

  const [errors, setErrors] = useState<Record<string, string>>({});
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
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handlePermissionToggle = (permissionId: string) => {
    setFormData(prev => ({
      ...prev,
      permissions: prev.permissions.includes(permissionId)
        ? prev.permissions.filter(p => p !== permissionId)
        : [...prev.permissions, permissionId]
    }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Nama role wajib diisi';
    }

    if (!formData.displayName.trim()) {
      newErrors.displayName = 'Display name wajib diisi';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Deskripsi wajib diisi';
    }

    if (formData.permissions.length === 0) {
      newErrors.permissions = 'Pilih minimal satu permission';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log('Role data:', formData);
      alert('Role berhasil ditambahkan!');
      
      // Reset form
      setFormData({
        name: '',
        displayName: '',
        description: '',
        status: 'active',
        permissions: [],
      });
      
    } catch (error) {
      console.error('Error adding role:', error);
      alert('Gagal menambahkan role. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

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
              <div className="space-y-1">
                <h1 className="text-3xl font-bold dark:text-white text-gray-900">Tambah Role Baru</h1>
                <p className="dark:text-gray-400 text-gray-600">Buat role baru dengan permission yang sesuai</p>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Basic Information */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium dark:text-white text-gray-900 mb-2">
                      Nama Role <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="contoh: operator"
                      className={`w-full px-4 py-2 dark:bg-zinc-800 bg-white dark:border-red-900/20 border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none dark:text-white text-gray-900 ${
                        errors.name ? 'border-red-500' : ''
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-500">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium dark:text-white text-gray-900 mb-2">
                      Display Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="displayName"
                      value={formData.displayName}
                      onChange={handleInputChange}
                      placeholder="contoh: Operator"
                      className={`w-full px-4 py-2 dark:bg-zinc-800 bg-white dark:border-red-900/20 border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none dark:text-white text-gray-900 ${
                        errors.displayName ? 'border-red-500' : ''
                      }`}
                    />
                    {errors.displayName && (
                      <p className="mt-1 text-sm text-red-500">{errors.displayName}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium dark:text-white text-gray-900 mb-2">
                      Deskripsi <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      placeholder="Deskripsi role dan tanggung jawabnya"
                      rows={3}
                      className={`w-full px-4 py-2 dark:bg-zinc-800 bg-white dark:border-red-900/20 border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none dark:text-white text-gray-900 resize-none ${
                        errors.description ? 'border-red-500' : ''
                      }`}
                    />
                    {errors.description && (
                      <p className="mt-1 text-sm text-red-500">{errors.description}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium dark:text-white text-gray-900 mb-2">
                      Status
                    </label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 dark:bg-zinc-800 bg-white dark:border-red-900/20 border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none dark:text-white text-gray-900"
                    >
                      <option value="active">Aktif</option>
                      <option value="inactive">Tidak Aktif</option>
                    </select>
                  </div>
                </div>

                {/* Permissions */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium dark:text-white text-gray-900 mb-2">
                      Permissions <span className="text-red-500">*</span>
                    </label>
                    {errors.permissions && (
                      <p className="mb-2 text-sm text-red-500">{errors.permissions}</p>
                    )}
                    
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
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-6 border-t dark:border-red-900/20 border-gray-200">
                <Link href="/users/roles">
                  <button
                    type="button"
                    className="px-6 py-2 dark:bg-zinc-800 bg-gray-100 dark:text-white text-gray-900 rounded-lg hover:dark:bg-zinc-700 hover:bg-gray-200 transition-colors"
                  >
                    Batal
                  </button>
                </Link>
                <button
                  type="submit"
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
                      <Save className="h-4 w-4" />
                      <span>Simpan Role</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
