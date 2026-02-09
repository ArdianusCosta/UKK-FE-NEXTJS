'use client';

import { useState, useEffect } from 'react';
import { Settings, User, Bell, Shield, Database, Palette, Globe, HelpCircle, Save, RotateCcw, Upload, Camera, Mail, Phone, Calendar, Lock, Key, Smartphone, Monitor, Moon, Sun, Volume2, VolumeX, Download } from 'lucide-react';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/contexts/ToastContext';

export default function PengaturanPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('profil');
  const { success, error, info } = useToast();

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

  const [settings, setSettings] = useState({
    // Profil
    nama: 'Administrator',
    email: 'admin@spatools.com',
    phone: '0812-3456-7890',
    bio: 'Administrator sistem peminjaman alat',
    avatar: '/api/placeholder/100/100',
    nip: '1234567890123456',
    jabatan: 'System Administrator',
    
    // Notifikasi
    emailNotifikasi: true,
    pushNotifikasi: true,
    notifikasiPeminjaman: true,
    notifikasiPengembalian: true,
    notifikasiTerlambat: true,
    notifikasiMaintenance: true,
    
    // Sistem
    dendaPerHari: 10000,
    maksimalPeminjaman: 7,
    maksimalAlat: 3,
    autoReminder: true,
    reminderDays: 1,
    gracePeriod: 1,
    
    // Tampilan
    tema: 'dark',
    bahasa: 'id',
    itemsPerPage: 10,
    compactMode: false,
    showAnimations: true,
    
    // Keamanan
    twoFactorEnabled: false,
    sessionTimeout: 30,
    requirePasswordChange: false,
    lastPasswordChange: '2024-01-01',
    
    // Backup
    autoBackup: true,
    backupFrequency: 'daily',
    backupRetention: 30,
    
    // API
    apiEnabled: true,
    apiKey: 'sk_test_123456789',
    webhookUrl: '',
  });

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSave = () => {
    // Simpan ke localStorage
    localStorage.setItem('appSettings', JSON.stringify(settings));
    
    // Apply theme changes
    const htmlElement = document.documentElement;
    if (settings.tema === 'dark') {
      htmlElement.classList.add('dark');
    } else {
      htmlElement.classList.remove('dark');
    }
    localStorage.setItem('theme', settings.tema);
    
    success('Pengaturan Disimpan', 'Semua perubahan pengaturan telah disimpan');
  };

  const handleReset = () => {
    // Reset ke default settings
    const defaultSettings = {
      nama: 'Administrator',
      email: 'admin@spatools.com',
      phone: '0812-3456-7890',
      bio: 'Administrator sistem peminjaman alat',
      avatar: '/api/placeholder/100/100',
      nip: '1234567890123456',
      jabatan: 'System Administrator',
      emailNotifikasi: true,
      pushNotifikasi: true,
      notifikasiPeminjaman: true,
      notifikasiPengembalian: true,
      notifikasiTerlambat: true,
      notifikasiMaintenance: true,
      dendaPerHari: 10000,
      maksimalPeminjaman: 7,
      maksimalAlat: 3,
      autoReminder: true,
      reminderDays: 1,
      gracePeriod: 1,
      tema: 'dark',
      bahasa: 'id',
      itemsPerPage: 10,
      compactMode: false,
      showAnimations: true,
      twoFactorEnabled: false,
      sessionTimeout: 30,
      requirePasswordChange: false,
      lastPasswordChange: '2024-01-01',
      autoBackup: true,
      backupFrequency: 'daily',
      backupRetention: 30,
      apiEnabled: true,
      apiKey: 'sk_test_123456789',
      webhookUrl: '',
    };
    
    setSettings(defaultSettings);
    info('Pengaturan Direset', 'Semua pengaturan telah dikembalikan ke default');
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSettings(prev => ({
          ...prev,
          avatar: reader.result as string
        }));
        success('Foto Profil Diubah', 'Foto profil berhasil diperbarui');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleThemeToggle = () => {
    const newTheme = settings.tema === 'dark' ? 'light' : 'dark';
    handleSettingChange('tema', newTheme);
  };

  const tabs = [
    { id: 'profil', label: 'Profil', icon: User },
    { id: 'notifikasi', label: 'Notifikasi', icon: Bell },
    { id: 'sistem', label: 'Sistem', icon: Database },
    { id: 'tampilan', label: 'Tampilan', icon: Palette },
    { id: 'keamanan', label: 'Keamanan', icon: Shield },
    { id: 'backup', label: 'Backup', icon: Database },
    { id: 'api', label: 'API', icon: Key },
  ];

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
                <h1 className="text-3xl font-bold dark:text-white text-gray-900">Pengaturan</h1>
                <p className="dark:text-gray-400 text-gray-600">Kelola preferensi dan konfigurasi sistem</p>
              </div>
              
              <div className="flex items-center gap-3">
                <Button 
                  variant="outline"
                  onClick={handleReset}
                  className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900 hover:dark:bg-zinc-800 hover:bg-gray-100"
                >
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Reset
                </Button>
                <Button 
                  onClick={handleSave}
                  className="bg-red-600 text-white hover:bg-red-700"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Simpan
                </Button>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
              {/* Sidebar Tabs */}
              <div className="lg:w-64">
                <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
                  <CardContent className="p-4">
                    <nav className="space-y-2">
                      {tabs.map((tab) => {
                        const Icon = tab.icon;
                        return (
                          <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`w-full flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-200 ${
                              activeTab === tab.id
                                ? 'bg-red-600 text-white shadow-[0_0_15px_rgba(220,38,38,0.3)]'
                                : 'dark:text-red-200 dark:hover:bg-red-800 dark:hover:text-white text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                            }`}
                          >
                            <Icon className="h-5 w-5" />
                            <span className="text-sm font-medium">{tab.label}</span>
                          </button>
                        );
                      })}
                    </nav>
                  </CardContent>
                </Card>
              </div>

              {/* Content Area */}
              <div className="flex-1">
                <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
                  <CardHeader>
                    <CardTitle className="dark:text-white text-gray-900 capitalize">
                      {tabs.find(tab => tab.id === activeTab)?.label}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Profil Tab */}
                    {activeTab === 'profil' && (
                      <div className="space-y-6">
                        {/* Avatar Section */}
                        <div className="flex items-center gap-6">
                          <div className="relative">
                            <div className="w-24 h-24 rounded-full overflow-hidden dark:bg-zinc-800 bg-gray-100">
                              {settings.avatar ? (
                                <img 
                                  src={settings.avatar} 
                                  alt="Profile" 
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                  <User className="h-12 w-12 dark:text-gray-500 text-gray-400" />
                                </div>
                              )}
                            </div>
                            <input
                              type="file"
                              id="avatar-upload"
                              accept="image/*"
                              onChange={handleAvatarUpload}
                              className="hidden"
                            />
                            <button
                              onClick={() => document.getElementById('avatar-upload')?.click()}
                              className="absolute bottom-0 right-0 p-2 rounded-full bg-red-600 text-white hover:bg-red-700 transition-colors"
                            >
                              <Camera className="h-4 w-4" />
                            </button>
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg font-medium dark:text-white text-gray-900">{settings.nama}</h3>
                            <p className="text-sm dark:text-gray-400 text-gray-500">{settings.jabatan}</p>
                            <p className="text-xs dark:text-gray-500 text-gray-400">NIP: {settings.nip}</p>
                          </div>
                        </div>

                        <Separator className="dark:border-red-900/20 border-gray-200" />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="nama" className="dark:text-white text-gray-900">Nama Lengkap</Label>
                            <Input
                              id="nama"
                              value={settings.nama}
                              onChange={(e) => handleSettingChange('nama', e.target.value)}
                              className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="email" className="dark:text-white text-gray-900">Email</Label>
                            <Input
                              id="email"
                              type="email"
                              value={settings.email}
                              onChange={(e) => handleSettingChange('email', e.target.value)}
                              className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="phone" className="dark:text-white text-gray-900">Telepon</Label>
                            <Input
                              id="phone"
                              value={settings.phone}
                              onChange={(e) => handleSettingChange('phone', e.target.value)}
                              className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="nip" className="dark:text-white text-gray-900">NIP</Label>
                            <Input
                              id="nip"
                              value={settings.nip}
                              onChange={(e) => handleSettingChange('nip', e.target.value)}
                              className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="jabatan" className="dark:text-white text-gray-900">Jabatan</Label>
                            <Input
                              id="jabatan"
                              value={settings.jabatan}
                              onChange={(e) => handleSettingChange('jabatan', e.target.value)}
                              className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="bio" className="dark:text-white text-gray-900">Bio</Label>
                          <Textarea
                            id="bio"
                            value={settings.bio}
                            onChange={(e) => handleSettingChange('bio', e.target.value)}
                            rows={3}
                            className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900 resize-none"
                          />
                        </div>
                      </div>
                    )}

                    {/* Notifikasi Tab */}
                    {activeTab === 'notifikasi' && (
                      <div className="space-y-4">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <Label className="dark:text-white text-gray-900">Notifikasi Email</Label>
                              <p className="text-sm dark:text-gray-400 text-gray-500">Terima notifikasi melalui email</p>
                            </div>
                            <Switch
                              checked={settings.emailNotifikasi}
                              onCheckedChange={(checked) => handleSettingChange('emailNotifikasi', checked)}
                            />
                          </div>
                          <div className="flex items-center justify-between">
                            <div>
                              <Label className="dark:text-white text-gray-900">Notifikasi Push</Label>
                              <p className="text-sm dark:text-gray-400 text-gray-500">Terima notifikasi browser</p>
                            </div>
                            <Switch
                              checked={settings.pushNotifikasi}
                              onCheckedChange={(checked) => handleSettingChange('pushNotifikasi', checked)}
                            />
                          </div>
                          <Separator className="dark:border-red-900/20 border-gray-200" />
                          <div className="flex items-center justify-between">
                            <div>
                              <Label className="dark:text-white text-gray-900">Peminjaman Baru</Label>
                              <p className="text-sm dark:text-gray-400 text-gray-500">Notifikasi saat ada peminjaman</p>
                            </div>
                            <Switch
                              checked={settings.notifikasiPeminjaman}
                              onCheckedChange={(checked) => handleSettingChange('notifikasiPeminjaman', checked)}
                            />
                          </div>
                          <div className="flex items-center justify-between">
                            <div>
                              <Label className="dark:text-white text-gray-900">Pengembalian</Label>
                              <p className="text-sm dark:text-gray-400 text-gray-500">Notifikasi saat alat dikembalikan</p>
                            </div>
                            <Switch
                              checked={settings.notifikasiPengembalian}
                              onCheckedChange={(checked) => handleSettingChange('notifikasiPengembalian', checked)}
                            />
                          </div>
                          <div className="flex items-center justify-between">
                            <div>
                              <Label className="dark:text-white text-gray-900">Keterlambatan</Label>
                              <p className="text-sm dark:text-gray-400 text-gray-500">Notifikasi untuk peminjaman terlambat</p>
                            </div>
                            <Switch
                              checked={settings.notifikasiTerlambat}
                              onCheckedChange={(checked) => handleSettingChange('notifikasiTerlambat', checked)}
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Sistem Tab */}
                    {activeTab === 'sistem' && (
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="denda" className="dark:text-white text-gray-900">Denda per Hari (Rp)</Label>
                            <Input
                              id="denda"
                              type="number"
                              value={settings.dendaPerHari}
                              onChange={(e) => handleSettingChange('dendaPerHari', parseInt(e.target.value))}
                              className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="maksimalPeminjaman" className="dark:text-white text-gray-900">Maksimal Peminjaman (Hari)</Label>
                            <Input
                              id="maksimalPeminjaman"
                              type="number"
                              value={settings.maksimalPeminjaman}
                              onChange={(e) => handleSettingChange('maksimalPeminjaman', parseInt(e.target.value))}
                              className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="maksimalAlat" className="dark:text-white text-gray-900">Maksimal Alat per Member</Label>
                            <Input
                              id="maksimalAlat"
                              type="number"
                              value={settings.maksimalAlat}
                              onChange={(e) => handleSettingChange('maksimalAlat', parseInt(e.target.value))}
                              className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                            />
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="dark:text-white text-gray-900">Auto Reminder</Label>
                            <p className="text-sm dark:text-gray-400 text-gray-500">Kirim reminder otomatis</p>
                          </div>
                          <Switch
                            checked={settings.autoReminder}
                            onCheckedChange={(checked) => handleSettingChange('autoReminder', checked)}
                          />
                        </div>
                      </div>
                    )}

                    {/* Tampilan Tab */}
                    {activeTab === 'tampilan' && (
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="tema" className="dark:text-white text-gray-900">Tema</Label>
                            <Select value={settings.tema} onValueChange={(value) => handleSettingChange('tema', value)}>
                              <SelectTrigger className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="dark:bg-zinc-900 dark:border-red-900/30 border-gray-200">
                                <SelectItem value="light">Light</SelectItem>
                                <SelectItem value="dark">Dark</SelectItem>
                                <SelectItem value="auto">Auto</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="bahasa" className="dark:text-white text-gray-900">Bahasa</Label>
                            <Select value={settings.bahasa} onValueChange={(value) => handleSettingChange('bahasa', value)}>
                              <SelectTrigger className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="dark:bg-zinc-900 dark:border-red-900/30 border-gray-200">
                                <SelectItem value="id">Bahasa Indonesia</SelectItem>
                                <SelectItem value="en">English</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="itemsPerPage" className="dark:text-white text-gray-900">Items per Page</Label>
                            <Select value={settings.itemsPerPage.toString()} onValueChange={(value) => handleSettingChange('itemsPerPage', parseInt(value))}>
                              <SelectTrigger className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="dark:bg-zinc-900 dark:border-red-900/30 border-gray-200">
                                <SelectItem value="5">5</SelectItem>
                                <SelectItem value="10">10</SelectItem>
                                <SelectItem value="20">20</SelectItem>
                                <SelectItem value="50">50</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Keamanan Tab */}
                    {activeTab === 'keamanan' && (
                      <div className="space-y-6">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <Label className="dark:text-white text-gray-900">Two-Factor Authentication</Label>
                              <p className="text-sm dark:text-gray-400 text-gray-500">Tambahkan keamanan ekstra ke akun Anda</p>
                            </div>
                            <Switch
                              checked={settings.twoFactorEnabled}
                              onCheckedChange={(checked) => handleSettingChange('twoFactorEnabled', checked)}
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="sessionTimeout" className="dark:text-white text-gray-900">Session Timeout (Menit)</Label>
                            <Input
                              id="sessionTimeout"
                              type="number"
                              value={settings.sessionTimeout}
                              onChange={(e) => handleSettingChange('sessionTimeout', parseInt(e.target.value))}
                              className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                            />
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div>
                              <Label className="dark:text-white text-gray-900">Require Password Change</Label>
                              <p className="text-sm dark:text-gray-400 text-gray-500">Paksa ubah password setiap 90 hari</p>
                            </div>
                            <Switch
                              checked={settings.requirePasswordChange}
                              onCheckedChange={(checked) => handleSettingChange('requirePasswordChange', checked)}
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label className="dark:text-white text-gray-900">Password Terakhir Diubah</Label>
                            <Input
                              value={settings.lastPasswordChange}
                              disabled
                              className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-gray-400 text-gray-500"
                            />
                          </div>
                        </div>
                        
                        <Separator className="dark:border-red-900/20 border-gray-200" />
                        
                        <div className="space-y-4">
                          <h4 className="font-medium dark:text-white text-gray-900">Ubah Password</h4>
                          <div className="space-y-4">
                            <div className="space-y-2">
                              <Label htmlFor="currentPassword" className="dark:text-white text-gray-900">Password Saat Ini</Label>
                              <Input
                                id="currentPassword"
                                type="password"
                                placeholder="Masukkan password saat ini"
                                className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="newPassword" className="dark:text-white text-gray-900">Password Baru</Label>
                              <Input
                                id="newPassword"
                                type="password"
                                placeholder="Masukkan password baru"
                                className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="confirmPassword" className="dark:text-white text-gray-900">Konfirmasi Password</Label>
                              <Input
                                id="confirmPassword"
                                type="password"
                                placeholder="Konfirmasi password baru"
                                className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                              />
                            </div>
                            <Button className="bg-red-600 text-white hover:bg-red-700">
                              <Lock className="h-4 w-4 mr-2" />
                              Ubah Password
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}
                  {/* Backup Tab */}
                    {activeTab === 'backup' && (
                      <div className="space-y-6">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <Label className="dark:text-white text-gray-900">Auto Backup</Label>
                              <p className="text-sm dark:text-gray-400 text-gray-500">Backup otomatis database</p>
                            </div>
                            <Switch
                              checked={settings.autoBackup}
                              onCheckedChange={(checked) => handleSettingChange('autoBackup', checked)}
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="backupFrequency" className="dark:text-white text-gray-900">Frekuensi Backup</Label>
                            <Select value={settings.backupFrequency} onValueChange={(value) => handleSettingChange('backupFrequency', value)}>
                              <SelectTrigger className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="dark:bg-zinc-900 dark:border-red-900/30 border-gray-200">
                                <SelectItem value="daily">Harian</SelectItem>
                                <SelectItem value="weekly">Mingguan</SelectItem>
                                <SelectItem value="monthly">Bulanan</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="backupRetention" className="dark:text-white text-gray-900">Retensi Backup (Hari)</Label>
                            <Input
                              id="backupRetention"
                              type="number"
                              value={settings.backupRetention}
                              onChange={(e) => handleSettingChange('backupRetention', parseInt(e.target.value))}
                              className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                            />
                          </div>
                        </div>
                        
                        <Separator className="dark:border-red-900/20 border-gray-200" />
                        
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-medium dark:text-white text-gray-900">Backup Manual</h4>
                              <p className="text-sm dark:text-gray-400 text-gray-500">Download backup sekarang</p>
                            </div>
                            <Button className="dark:bg-red-600 dark:hover:bg-red-700 bg-red-600 text-white hover:bg-red-700">
                              <Download className="h-4 w-4 mr-2" />
                              Download
                            </Button>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="text-sm dark:text-gray-400 text-gray-500">
                              <p>Backup terakhir: <span className="font-medium dark:text-white text-gray-900">-</span></p>
                              <p>Ukuran backup: <span className="font-medium dark:text-white text-gray-900">-</span></p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* API Tab */}
                    {activeTab === 'api' && (
                      <div className="space-y-6">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <Label className="dark:text-white text-gray-900">API Access</Label>
                              <p className="text-sm dark:text-gray-400 text-gray-500">Aktifkan akses API</p>
                            </div>
                            <Switch
                              checked={settings.apiEnabled}
                              onCheckedChange={(checked) => handleSettingChange('apiEnabled', checked)}
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="apiKey" className="dark:text-white text-gray-900">API Key</Label>
                            <div className="flex gap-2">
                              <Input
                                id="apiKey"
                                value={settings.apiKey}
                                onChange={(e) => handleSettingChange('apiKey', e.target.value)}
                                className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900 font-mono"
                                type="password"
                              />
                              <Button
                                variant="outline"
                                className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                                onClick={() => {
                                  navigator.clipboard.writeText(settings.apiKey);
                                  success('API Key Disalin', 'API key telah disalin ke clipboard');
                                }}
                              >
                                <Key className="h-4 w-4 mr-2" />
                                Salin
                              </Button>
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="webhookUrl" className="dark:text-white text-gray-900">Webhook URL</Label>
                            <Input
                              id="webhookUrl"
                              value={settings.webhookUrl}
                              onChange={(e) => handleSettingChange('webhookUrl', e.target.value)}
                              placeholder="https://example.com/webhook"
                              className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                            />
                          </div>
                        </div>
                        
                        <Separator className="dark:border-red-900/20 border-gray-200" />
                        
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-medium dark:text-white text-gray-900 mb-2">API Documentation</h4>
                            <div className="p-4 dark:bg-zinc-800 bg-gray-50 rounded-lg">
                              <p className="text-sm dark:text-gray-300 text-gray-600 mb-2">
                                API Endpoint: <code className="dark:bg-zinc-700 bg-gray-200 px-2 py-1 rounded text-xs">https://api.spatools.com/v1</code>
                              </p>
                              <p className="text-sm dark:text-gray-300 text-gray-600 mb-2">
                                Authentication: Bearer Token
                              </p>
                              <p className="text-sm dark:text-gray-300 text-gray-600">
                                Rate Limit: 1000 requests/hour
                              </p>
                              <Button variant="outline" className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900">
                                <Globe className="h-4 w-4 mr-2" />
                                Buka Dokumentasi
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
