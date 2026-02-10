'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, Edit, UserCheck, Shield, Mail, Calendar, Check, X, Upload } from 'lucide-react';
import Link from 'next/link';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';

interface ViewUserPageProps {
  params: {
    id: string;
  };
}

export default function ViewUserPage({ params }: ViewUserPageProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userData, setUserData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    username: '',
    role: 'Member',
    status: 'active',
    avatar: null as File | null,
  });

  const roles = [
    { value: 'Super Admin', label: 'Super Admin' },
    { value: 'Admin', label: 'Admin' },
    { value: 'Operator', label: 'Operator' },
    { value: 'Member', label: 'Member' },
    { value: 'Maintenance', label: 'Maintenance' },
    { value: 'Viewer', label: 'Viewer' },
  ];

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
          avatar: '/api/placeholder/80/80',
        };
        
        setUserData(mockUser);
        setFormData({
          name: mockUser.name,
          email: mockUser.email,
          username: mockUser.username,
          role: mockUser.role,
          status: mockUser.status,
          avatar: null,
        });
      } catch (error) {
        console.error('Error fetching user data:', error);
        showToast('Gagal memuat data user', 'error');
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserData();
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
      if (userData) {
        setFormData({
          name: userData.name,
          email: userData.email,
          username: userData.username,
          role: userData.role,
          status: userData.status,
          avatar: null,
        });
      }
    }
    setIsEditing(!isEditing);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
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

  const handleSave = async () => {
    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log('Updated user data:', formData);
      
      // Update userData with new values
      setUserData(prev => ({
        ...prev,
        ...formData,
        updatedAt: new Date().toISOString().split('T')[0],
      }));
      
      setIsEditing(false);
      showToast('User berhasil diperbarui!', 'success');
      
    } catch (error) {
      console.error('Error updating user:', error);
      showToast('Gagal memperbarui user. Silakan coba lagi.', 'error');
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
              <X className="h-12 w-12 dark:text-gray-500 text-gray-400 mx-auto mb-4" />
              <h2 className="text-xl font-semibold dark:text-white text-gray-900 mb-2">User Tidak Ditemukan</h2>
              <p className="dark:text-gray-400 text-gray-600 mb-4">User yang Anda cari tidak ditemukan.</p>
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
              <div className="flex-1">
                <h1 className="text-3xl font-bold dark:text-white text-gray-900">Detail User</h1>
                <p className="dark:text-gray-400 text-gray-600">Informasi lengkap dan konfigurasi user</p>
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

            {/* User Details */}
            <div className="dark:bg-zinc-900 bg-white dark:border-red-900/20 border-gray-200 rounded-lg p-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-20 h-20 rounded-full overflow-hidden dark:bg-zinc-800 bg-gray-100 flex-shrink-0">
                  {isEditing && formData.avatar ? (
                    <img 
                      src={URL.createObjectURL(formData.avatar)} 
                      alt="Avatar preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img 
                      src={userData.avatar} 
                      alt={userData.name}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="flex-1">
                  {isEditing ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium dark:text-white text-gray-900 mb-1">Nama Lengkap</label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 dark:bg-zinc-800 bg-white dark:border-red-900/20 border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none dark:text-white text-gray-900"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium dark:text-white text-gray-900 mb-1">Email</label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 dark:bg-zinc-800 bg-white dark:border-red-900/20 border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none dark:text-white text-gray-900"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium dark:text-white text-gray-900 mb-1">Username</label>
                          <input
                            type="text"
                            name="username"
                            value={formData.username}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 dark:bg-zinc-800 bg-white dark:border-red-900/20 border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none dark:text-white text-gray-900"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium dark:text-white text-gray-900 mb-1">Role</label>
                          <select
                            name="role"
                            value={formData.role}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 dark:bg-zinc-800 bg-white dark:border-red-900/20 border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none dark:text-white text-gray-900"
                          >
                            {roles.map((role) => (
                              <option key={role.value} value={role.value}>{role.label}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                        <div>
                          <label className="block text-sm font-medium dark:text-white text-gray-900 mb-1">Avatar</label>
                          <div className="flex items-center gap-2">
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleFileChange}
                              className="hidden"
                              id="avatar-upload-edit"
                            />
                            <label
                              htmlFor="avatar-upload-edit"
                              className="flex items-center gap-2 px-3 py-2 dark:bg-zinc-800 bg-gray-100 dark:text-white text-gray-900 rounded-lg hover:dark:bg-zinc-700 hover:bg-gray-200 transition-colors cursor-pointer text-sm"
                            >
                              <Upload className="h-4 w-4" />
                              <span>Pilih Avatar</span>
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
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
                    </>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t dark:border-red-900/20 border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                    <Shield className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div>
                    <p className="text-sm dark:text-gray-400 text-gray-500">Role</p>
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${getRoleBadge(isEditing ? formData.role : userData.role)}`}>
                      {isEditing ? formData.role : userData.role}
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

              {/* Permissions */}
              <div className="mt-6">
                <h3 className="text-sm font-medium dark:text-white text-gray-900 mb-3">Permissions</h3>
                <div className="space-y-2">
                  {userData.permissions.map((permission: string, index: number) => (
                    <div key={index} className="flex items-center gap-2 px-3 py-2 dark:bg-zinc-800 bg-gray-50 rounded-lg">
                      <Check className="h-4 w-4 text-green-600 dark:text-green-400" />
                      <span className="text-sm dark:text-gray-300 text-gray-700">{permission}</span>
                    </div>
                  ))}
                </div>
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
