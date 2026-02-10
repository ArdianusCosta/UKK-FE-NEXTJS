'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, Save, X, Key, Folder, Code } from 'lucide-react';
import Link from 'next/link';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';

export default function AddPermission() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    displayName: '',
    description: '',
    module: 'General',
    category: 'CRUD',
    status: 'active',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const modules = [
    'General',
    'User Management',
    'Inventory',
    'Peminjaman',
    'Maintenance',
    'Reporting',
  ];

  const categories = [
    { value: 'CRUD', label: 'CRUD' },
    { value: 'Management', label: 'Management' },
    { value: 'Transaction', label: 'Transaction' },
    { value: 'Reporting', label: 'Reporting' },
    { value: 'View', label: 'View' },
  ];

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

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Nama permission wajib diisi';
    }

    if (!formData.displayName.trim()) {
      newErrors.displayName = 'Display name wajib diisi';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Deskripsi wajib diisi';
    }

    if (!formData.module) {
      newErrors.module = 'Module wajib dipilih';
    }

    if (!formData.category) {
      newErrors.category = 'Kategori wajib dipilih';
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
      
      console.log('Permission data:', formData);
      alert('Permission berhasil ditambahkan!');
      
      // Reset form
      setFormData({
        name: '',
        displayName: '',
        description: '',
        module: 'General',
        category: 'CRUD',
        status: 'active',
      });
      
    } catch (error) {
      console.error('Error adding permission:', error);
      alert('Gagal menambahkan permission. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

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
                <h1 className="text-3xl font-bold dark:text-white text-gray-900">Tambah Permission Baru</h1>
                <p className="dark:text-gray-400 text-gray-600">Buat permission baru untuk sistem</p>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Basic Information */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium dark:text-white text-gray-900 mb-2">
                      Nama Permission <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="contoh: create_user"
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
                      placeholder="contoh: Create User"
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
                      placeholder="Deskripsi singkat tentang permission ini"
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
                      Module <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="module"
                      value={formData.module}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-2 dark:bg-zinc-800 bg-white dark:border-red-900/20 border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none dark:text-white text-gray-900 ${
                        errors.module ? 'border-red-500' : ''
                      }`}
                    >
                      {modules.map((module) => (
                        <option key={module} value={module}>{module}</option>
                      ))}
                    </select>
                    {errors.module && (
                      <p className="mt-1 text-sm text-red-500">{errors.module}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium dark:text-white text-gray-900 mb-2">
                      Kategori <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-2 dark:bg-zinc-800 bg-white dark:border-red-900/20 border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none dark:text-white text-gray-900 ${
                        errors.category ? 'border-red-500' : ''
                      }`}
                    >
                      {categories.map((category) => (
                        <option key={category.value} value={category.value}>{category.label}</option>
                      ))}
                    </select>
                    {errors.category && (
                      <p className="mt-1 text-sm text-red-500">{errors.category}</p>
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

                {/* Preview */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium dark:text-white text-gray-900 mb-2">
                      Preview
                    </label>
                    <div className="dark:bg-zinc-800 bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                          <Key className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium dark:text-white text-gray-900">
                            {formData.displayName || 'Display Name'}
                          </div>
                          <div className="text-sm dark:text-gray-400 text-gray-500 font-mono">
                            {formData.name || 'permission_name'}
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="text-sm dark:text-gray-300 text-gray-700">
                          <span className="font-medium">Deskripsi:</span> {formData.description || 'Deskripsi permission'}
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <Folder className="h-4 w-4 dark:text-gray-400 text-gray-500" />
                            <span className="text-sm dark:text-gray-300 text-gray-700">
                              <span className="font-medium">Module:</span> {formData.module || 'General'}
                            </span>
                          </div>
                          <div className={`px-2 py-1 rounded-full text-xs ${getCategoryColor(formData.category)}`}>
                            {formData.category || 'CRUD'}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="dark:bg-zinc-800/50 bg-blue-50 dark:border-red-900/20 border-blue-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <Key className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                      <div className="space-y-1">
                        <h4 className="font-medium text-blue-900 dark:text-blue-100">Tips Penamaan Permission</h4>
                        <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
                          <li>• Gunakan snake_case untuk nama permission (contoh: create_user)</li>
                          <li>• Nama harus unik dan deskriptif</li>
                          <li>• Pilih module yang sesuai dengan fungsi permission</li>
                          <li>• Kategori membantu dalam pengelompokan permission</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-6 border-t dark:border-red-900/20 border-gray-200">
                <Link href="/users/permissions">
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
                      <span>Simpan Permission</span>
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
