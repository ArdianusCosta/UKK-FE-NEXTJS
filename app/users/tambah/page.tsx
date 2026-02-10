'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, Save, X, UserCheck, Shield, Mail, Calendar, Upload } from 'lucide-react';
import Link from 'next/link';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';

export default function AddUser() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
    role: 'Member',
    status: 'active',
    avatar: null as File | null,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const roles = [
    { value: 'Super Admin', label: 'Super Admin' },
    { value: 'Admin', label: 'Admin' },
    { value: 'Operator', label: 'Operator' },
    { value: 'Member', label: 'Member' },
    { value: 'Maintenance', label: 'Maintenance' },
    { value: 'Viewer', label: 'Viewer' },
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        avatar: file
      }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Nama lengkap wajib diisi';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email wajib diisi';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Format email tidak valid';
    }

    if (!formData.username.trim()) {
      newErrors.username = 'Username wajib diisi';
    } else if (formData.username.length < 3) {
      newErrors.username = 'Username minimal 3 karakter';
    }

    if (!formData.password) {
      newErrors.password = 'Password wajib diisi';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password minimal 6 karakter';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Konfirmasi password wajib diisi';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Password tidak cocok';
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
      
      console.log('User data:', formData);
      alert('User berhasil ditambahkan!');
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        username: '',
        password: '',
        confirmPassword: '',
        role: 'Member',
        status: 'active',
        avatar: null,
      });
      
    } catch (error) {
      console.error('Error adding user:', error);
      alert('Gagal menambahkan user. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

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
                <h1 className="text-3xl font-bold dark:text-white text-gray-900">Tambah User Baru</h1>
                <p className="dark:text-gray-400 text-gray-600">Buat user baru dengan role dan permission yang sesuai</p>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Personal Information */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium dark:text-white text-gray-900 mb-2">
                      Nama Lengkap <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="contoh: John Doe"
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
                      Email <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 dark:text-gray-400 text-gray-500" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="contoh: john@example.com"
                        className={`w-full pl-10 pr-4 py-2 dark:bg-zinc-800 bg-white dark:border-red-900/20 border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none dark:text-white text-gray-900 ${
                          errors.email ? 'border-red-500' : ''
                        }`}
                      />
                    </div>
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium dark:text-white text-gray-900 mb-2">
                      Username <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleInputChange}
                      placeholder="contoh: johndoe"
                      className={`w-full px-4 py-2 dark:bg-zinc-800 bg-white dark:border-red-900/20 border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none dark:text-white text-gray-900 ${
                        errors.username ? 'border-red-500' : ''
                      }`}
                    />
                    {errors.username && (
                      <p className="mt-1 text-sm text-red-500">{errors.username}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium dark:text-white text-gray-900 mb-2">
                      Password <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder="Minimal 6 karakter"
                      className={`w-full px-4 py-2 dark:bg-zinc-800 bg-white dark:border-red-900/20 border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none dark:text-white text-gray-900 ${
                        errors.password ? 'border-red-500' : ''
                      }`}
                    />
                    {errors.password && (
                      <p className="mt-1 text-sm text-red-500">{errors.password}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium dark:text-white text-gray-900 mb-2">
                      Konfirmasi Password <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      placeholder="Ketik ulang password"
                      className={`w-full px-4 py-2 dark:bg-zinc-800 bg-white dark:border-red-900/20 border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none dark:text-white text-gray-900 ${
                        errors.confirmPassword ? 'border-red-500' : ''
                      }`}
                    />
                    {errors.confirmPassword && (
                      <p className="mt-1 text-sm text-red-500">{errors.confirmPassword}</p>
                    )}
                  </div>
                </div>

                {/* Role & Status */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium dark:text-white text-gray-900 mb-2">
                      Role <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="role"
                      value={formData.role}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-2 dark:bg-zinc-800 bg-white dark:border-red-900/20 border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none dark:text-white text-gray-900 ${
                        errors.role ? 'border-red-500' : ''
                      }`}
                    >
                      {roles.map((role) => (
                        <option key={role.value} value={role.value}>{role.label}</option>
                      ))}
                    </select>
                    {errors.role && (
                      <p className="mt-1 text-sm text-red-500">{errors.role}</p>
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

                  <div>
                    <label className="block text-sm font-medium dark:text-white text-gray-900 mb-2">
                      Avatar
                    </label>
                    <div className="flex items-center gap-4">
                      <div className="w-20 h-20 rounded-lg dark:bg-zinc-800 bg-gray-100 flex items-center justify-center overflow-hidden">
                        {formData.avatar ? (
                          <img 
                            src={URL.createObjectURL(formData.avatar)} 
                            alt="Avatar preview"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <UserCheck className="h-8 w-8 dark:text-gray-600 text-gray-400" />
                        )}
                      </div>
                      <div className="flex-1">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileChange}
                          className="hidden"
                          id="avatar-upload"
                        />
                        <label
                          htmlFor="avatar-upload"
                          className="flex items-center gap-2 px-4 py-2 dark:bg-zinc-800 bg-gray-100 dark:text-white text-gray-900 rounded-lg hover:dark:bg-zinc-700 hover:bg-gray-200 transition-colors cursor-pointer"
                        >
                          <Upload className="h-4 w-4" />
                          <span>Pilih Avatar</span>
                        </label>
                        <p className="text-xs dark:text-gray-400 text-gray-500">
                          Format: JPG, PNG, GIF. Maksimal 2MB
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Role Preview */}
                  <div className="dark:bg-zinc-800/50 bg-gray-50 rounded-lg p-4">
                    <h4 className="text-sm font-medium dark:text-white text-gray-900 mb-3">Preview Role</h4>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                        <Shield className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div className="flex-1">
                        <div className={`px-3 py-1 rounded-full text-sm font-medium ${getRoleBadge(formData.role)}`}>
                          {formData.role}
                        </div>
                        <div className="text-xs dark:text-gray-400 text-gray-500 mt-1">
                          User dengan role ini akan mendapatkan permission sesuai dengan role yang dipilih
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-6 border-t dark:border-red-900/20 border-gray-200">
                <Link href="/users">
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
                      <span>Simpan User</span>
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
