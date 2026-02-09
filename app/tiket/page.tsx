'use client';

import { useState, useEffect } from 'react';
import { Search, Filter, Download, Ticket, Calendar, User, Package, Clock, CheckCircle, AlertCircle, QrCode, Palette, Settings, Plus, Eye, Edit, Trash2, Scissors } from 'lucide-react';
import Link from 'next/link';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/contexts/ToastContext';

// Mock data untuk tiket
const mockTiketData = [
  {
    id: 1,
    kodeTiket: 'TKT-2024-001',
    kodeTransaksi: 'TRX-001',
    memberName: 'Ahmad Rizki',
    memberEmail: 'ahmad.rizki@email.com',
    alatName: 'Bor Listrik Makita',
    alatKode: 'TL-001',
    tanggalPinjam: '2024-01-15',
    tanggalKembali: '2024-01-20',
    status: 'active',
    qrCode: 'TKT-2024-001-TRX-001',
    warnaTema: '#dc2626',
    warnaBg: '#fef2f2',
    warnaText: '#991b1b',
    createdAt: '2024-01-15T10:30:00',
    printed: false,
  },
  {
    id: 2,
    kodeTiket: 'TKT-2024-002',
    kodeTransaksi: 'TRX-002',
    memberName: 'Siti Nurhaliza',
    memberEmail: 'siti.nur@email.com',
    alatName: 'Mesin Gerinda Bosch',
    alatKode: 'TL-002',
    tanggalPinjam: '2024-01-16',
    tanggalKembali: '2024-01-21',
    status: 'completed',
    qrCode: 'TKT-2024-002-TRX-002',
    warnaTema: '#059669',
    warnaBg: '#ecfdf5',
    warnaText: '#064e3b',
    createdAt: '2024-01-16T14:15:00',
    printed: true,
  },
  {
    id: 3,
    kodeTiket: 'TKT-2024-003',
    kodeTransaksi: 'TRX-003',
    memberName: 'Budi Santoso',
    memberEmail: 'budi.santoso@email.com',
    alatName: 'Palu Godam',
    alatKode: 'TL-003',
    tanggalPinjam: '2024-01-17',
    tanggalKembali: '2024-01-24',
    status: 'active',
    qrCode: 'TKT-2024-003-TRX-003',
    warnaTema: '#7c3aed',
    warnaBg: '#f3f0ff',
    warnaText: '#5b21b6',
    createdAt: '2024-01-17T09:45:00',
    printed: false,
  },
  // Generate additional tickets with consistent data
  ...Array.from({ length: 10 }, (_, i) => ({
    id: i + 4,
    kodeTiket: `TKT-2024-${String(i + 4).padStart(3, '0')}`,
    kodeTransaksi: `TRX-${String(i + 4).padStart(3, '0')}`,
    memberName: `Member ${i + 4}`,
    memberEmail: `member${i + 4}@email.com`,
    alatName: `Alat ${i + 4}`,
    alatKode: `TL-${String(i + 4).padStart(3, '0')}`,
    tanggalPinjam: `2024-01-${String((i % 28) + 1).padStart(2, '0')}`,
    tanggalKembali: `2024-01-${String(((i + 7) % 28) + 1).padStart(2, '0')}`,
    status: i % 3 === 0 ? 'completed' : 'active',
    qrCode: `TKT-2024-${String(i + 4).padStart(3, '0')}-TRX-${String(i + 4).padStart(3, '0')}`,
    warnaTema: ['#dc2626', '#059669', '#7c3aed', '#ea580c', '#0891b2'][i % 5],
    warnaBg: '#ffffff',
    warnaText: '#000000',
    createdAt: `2024-01-${String((i % 28) + 1).padStart(2, '0')}T${String((i % 24)).padStart(2, '0')}:${String((i % 60)).padStart(2, '0')}:00`,
    printed: i % 2 === 0,
  })),
];

export default function TiketPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [statusFilter, setStatusFilter] = useState('semua');
  const [selectedTiket, setSelectedTiket] = useState<any>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);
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

  // Filter data based on search and filters
  const filteredData = mockTiketData.filter(item => {
    const matchesSearch = 
      item.kodeTiket.toLowerCase().includes(searchValue.toLowerCase()) ||
      item.kodeTransaksi.toLowerCase().includes(searchValue.toLowerCase()) ||
      item.memberName.toLowerCase().includes(searchValue.toLowerCase()) ||
      item.alatName.toLowerCase().includes(searchValue.toLowerCase());
    
    const matchesStatus = statusFilter === 'semua' || item.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    if (status === 'active') {
      return (
        <Badge variant="default" className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-full bg-blue-500"></div>
          <span>Aktif</span>
        </Badge>
      );
    } else if (status === 'completed') {
      return (
        <Badge variant="secondary" className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span>Selesai</span>
        </Badge>
      );
    }
    return (
      <Badge variant="outline" className="flex items-center gap-1">
        <div className="w-3 h-3 rounded-full bg-gray-500"></div>
        <span>{status}</span>
      </Badge>
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    
    return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    
    return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
  };

  const handlePrintTiket = (tiket: any) => {
    // Simulate print functionality
    success('Tiket Dicetak', `Tiket ${tiket.kodeTiket} berhasil dicetak`);
    
    // Update printed status
    tiket.printed = true;
  };

  const handleDownloadTiket = (tiket: any) => {
    // Simulate download functionality
    success('Tiket Diunduh', `Tiket ${tiket.kodeTiket} berhasil diunduh`);
  };

  const handleCustomizeTiket = (tiket: any) => {
    setSelectedTiket(tiket);
    setIsCustomizeOpen(true);
  };

  const TiketPreview = ({ tiket, isPreview = false }: { tiket: any; isPreview?: boolean }) => {
    return (
      <div className="max-w-md mx-auto">
        {/* Tiket Design */}
        <div 
          className="relative rounded-lg shadow-2xl overflow-hidden"
          style={{ backgroundColor: tiket.warnaBg }}
        >
          {/* Header Pattern */}
          <div 
            className="h-2"
            style={{ backgroundColor: tiket.warnaTema }}
          />
          
          {/* Main Content */}
          <div className="p-6">
            {/* Header */}
            <div className="text-center mb-6">
              <div className="flex justify-center mb-3">
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: tiket.warnaTema }}
                >
                  <Ticket className="h-8 w-8 text-white" />
                </div>
              </div>
              <h3 
                className="text-xl font-bold mb-1"
                style={{ color: tiket.warnaText }}
              >
                TIKET PEMINJAMAN
              </h3>
              <p 
                className="text-sm opacity-75"
                style={{ color: tiket.warnaText }}
              >
                Sistem Peminjaman Alat
              </p>
            </div>

            {/* Tiket Info */}
            <div className="space-y-4 mb-6">
              <div className="text-center">
                <p 
                  className="text-2xl font-mono font-bold"
                  style={{ color: tiket.warnaTema }}
                >
                  {tiket.kodeTiket}
                </p>
              </div>

              <div className="border-t border-b border-dashed" style={{ borderColor: tiket.warnaTema, opacity: 0.3 }}>
                <div className="py-3 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm" style={{ color: tiket.warnaText }}>Member:</span>
                    <span className="text-sm font-medium" style={{ color: tiket.warnaText }}>{tiket.memberName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm" style={{ color: tiket.warnaText }}>Alat:</span>
                    <span className="text-sm font-medium" style={{ color: tiket.warnaText }}>{tiket.alatName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm" style={{ color: tiket.warnaText }}>Kode:</span>
                    <span className="text-sm font-medium" style={{ color: tiket.warnaText }}>{tiket.alatKode}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm" style={{ color: tiket.warnaText }}>Pinjam:</span>
                  <span className="text-sm font-medium" style={{ color: tiket.warnaText }}>{formatDate(tiket.tanggalPinjam)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm" style={{ color: tiket.warnaText }}>Kembali:</span>
                  <span className="text-sm font-medium" style={{ color: tiket.warnaText }}>{formatDate(tiket.tanggalKembali)}</span>
                </div>
              </div>
            </div>

            {/* QR Code */}
            <div className="text-center">
              <div className="inline-block p-3 bg-white rounded-lg">
                <QrCode className="h-24 w-24" style={{ color: tiket.warnaTema }} />
              </div>
              <p className="text-xs mt-2" style={{ color: tiket.warnaText }}>
                {tiket.qrCode}
              </p>
            </div>

            {/* Footer */}
            <div className="mt-6 pt-4 border-t" style={{ borderColor: tiket.warnaTema, opacity: 0.3 }}>
              <div className="flex justify-between items-center">
                <p className="text-xs" style={{ color: tiket.warnaText }}>
                  Dibuat: {formatDateTime(tiket.createdAt)}
                </p>
                <div className="flex items-center gap-1">
                  <CheckCircle className="h-3 w-3" style={{ color: tiket.warnaTema }} />
                  <span className="text-xs" style={{ color: tiket.warnaText }}>Valid</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tear Line */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t-2 border-dashed" style={{ borderColor: tiket.warnaTema, opacity: 0.5 }} />
            </div>
            <div className="flex justify-center">
              <div 
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ backgroundColor: tiket.warnaBg }}
              >
                <Scissors className="h-4 w-4" style={{ color: tiket.warnaTema }} />
              </div>
            </div>
          </div>

          {/* Stub */}
          <div className="p-4 text-center">
            <p className="text-xs" style={{ color: tiket.warnaText, opacity: 0.7 }}>
              STUB - KEEP FOR YOUR RECORDS
            </p>
            <p className="text-xs font-mono mt-1" style={{ color: tiket.warnaText }}>
              {tiket.kodeTiket}
            </p>
          </div>
        </div>
      </div>
    );
  };

  const PrintModal = ({ tiket }: { tiket: any }) => {
    return (
      <div className="space-y-6">
        {/* Print Options */}
        <div className="space-y-4">
          <h4 className="font-medium dark:text-white text-gray-900">Opsi Cetak</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm dark:text-gray-300 text-gray-700">Ukuran Kertas</label>
              <Select defaultValue="a4">
                <SelectTrigger className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="dark:bg-zinc-900 dark:border-red-900/30 border-gray-200">
                  <SelectItem value="a4">A4</SelectItem>
                  <SelectItem value="a5">A5</SelectItem>
                  <SelectItem value="letter">Letter</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm dark:text-gray-300 text-gray-700">Orientasi</label>
              <Select defaultValue="portrait">
                <SelectTrigger className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="dark:bg-zinc-900 dark:border-red-900/30 border-gray-200">
                  <SelectItem value="portrait">Portrait</SelectItem>
                  <SelectItem value="landscape">Landscape</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm dark:text-gray-300 text-gray-700">Kualitas</label>
              <select className="w-full px-3 py-2 dark:bg-zinc-800 bg-white border dark:border-red-900/30 border-gray-300 rounded-lg dark:text-white text-gray-900">
                <option>Normal</option>
                <option>Tinggi</option>
                <option>Draft</option>
              </select>
            </div>
          </div>
        </div>

        {/* Preview */}
        <div className="border dark:border-red-900/20 border-gray-200 rounded-lg p-4">
          <h4 className="font-medium dark:text-white text-gray-900 mb-4">Preview Cetak</h4>
          <div className="transform scale-75 origin-top">
            <TiketPreview tiket={tiket} isPreview={true} />
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
          >
            Batal
          </Button>
          <Button
            onClick={() => {
              success('Tiket Dicetak', `Tiket ${tiket.kodeTiket} berhasil dicetak`);
              onClose();
            }}
            className="bg-red-600 text-white hover:bg-red-700"
          >
            <Download className="h-4 w-4 mr-2" />
            Cetak Tiket
          </Button>
        </div>
      </div>
    );
  };

  const TemplateModal = ({ onClose, onSelect }: { onClose: () => void; onSelect: (template: string) => void }) => {
    const [selectedTemplate, setSelectedTemplate] = useState('modern');
    
    const templates = [
      {
        id: 'modern',
        name: 'Modern',
        description: 'Design modern dengan warna solid',
        preview: 'bg-gradient-to-br from-blue-500 to-purple-600',
      },
      {
        id: 'classic',
        name: 'Classic',
        description: 'Design klasik dengan border elegant',
        preview: 'bg-gradient-to-br from-amber-500 to-orange-600',
      },
      {
        id: 'minimal',
        name: 'Minimal',
        description: 'Design minimalis dengan clean layout',
        preview: 'bg-gradient-to-br from-gray-500 to-gray-700',
      },
      {
        id: 'colorful',
        name: 'Colorful',
        description: 'Design colorful dengan vibrant colors',
        preview: 'bg-gradient-to-br from-pink-500 to-yellow-500',
      },
    ];

    return (
      <div className="space-y-6">
        <div>
          <h4 className="font-medium dark:text-white text-gray-900 mb-4">Pilih Template Tiket</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {templates.map((template) => (
              <div
                key={template.id}
                onClick={() => setSelectedTemplate(template.id)}
                className={`relative rounded-lg border-2 cursor-pointer transition-all ${
                  selectedTemplate === template.id
                    ? 'border-red-500 shadow-lg'
                    : 'dark:border-red-900/30 border-gray-300 hover:border-red-400'
                }`}
              >
                <div className={`h-32 rounded-t-lg ${template.preview}`} />
                <div className="p-4 dark:bg-zinc-800 bg-white">
                  <h5 className="font-medium dark:text-white text-gray-900">{template.name}</h5>
                  <p className="text-sm dark:text-gray-400 text-gray-500">{template.description}</p>
                </div>
                {selectedTemplate === template.id && (
                  <div className="absolute top-2 right-2">
                    <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                      <CheckCircle className="h-4 w-4 text-white" />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
          >
            Batal
          </Button>
          <Button
            onClick={() => {
              success('Template Dipilih', `Template ${selectedTemplate} telah dipilih`);
              onSelect(selectedTemplate);
              onClose();
            }}
            className="bg-red-600 text-white hover:bg-red-700"
          >
            Gunakan Template
          </Button>
        </div>
      </div>
    );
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
                <h1 className="text-3xl font-bold dark:text-white text-gray-900">Tiket Peminjaman</h1>
                <p className="dark:text-gray-400 text-gray-600">Kelola dan customisasi tiket peminjaman alat</p>
              </div>
              
              <div className="flex items-center gap-3">
                <Link href="/tiket/template">
                  <button className="flex items-center gap-2 px-4 py-2 dark:bg-zinc-800 bg-gray-100 dark:text-white text-gray-900 rounded-lg hover:dark:bg-zinc-700 hover:bg-gray-200 transition-colors">
                    <Settings className="h-4 w-4" />
                    <span className="hidden sm:inline">Template</span>
                  </button>
                </Link>
                <button className="flex items-center gap-2 px-4 py-2 dark:bg-zinc-800 bg-gray-100 dark:text-white text-gray-900 rounded-lg hover:dark:bg-zinc-700 hover:bg-gray-200 transition-colors">
                  <Download className="h-4 w-4" />
                  <span className="hidden sm:inline">Export</span>
                </button>
                <Link href="/tiket/buat">
                  <button className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors shadow-[0_0_15px_rgba(220,38,38,0.3)]">
                    <Plus className="h-4 w-4" />
                    <span>Buat Tiket</span>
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
                  placeholder="Cari tiket..."
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  className="bg-transparent outline-none text-sm dark:text-white text-gray-900 dark:placeholder-gray-500 placeholder-gray-400 w-full"
                />
              </div>
              
              <div className="flex items-center gap-2">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent className="dark:bg-zinc-900 dark:border-red-900/30 border-gray-200">
                    <SelectItem value="semua">Semua Status</SelectItem>
                    <SelectItem value="active">Aktif</SelectItem>
                    <SelectItem value="completed">Selesai</SelectItem>
                  </SelectContent>
                </Select>

                <button className="flex items-center gap-2 px-4 py-2 dark:bg-zinc-800 bg-gray-100 dark:text-white text-gray-900 rounded-lg hover:dark:bg-zinc-700 hover:bg-gray-200 transition-colors">
                  <Filter className="h-4 w-4" />
                  <span className="hidden sm:inline">Filter</span>
                </button>
              </div>
            </div>

            {/* Tiket Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredData.map((tiket) => (
                <Card key={tiket.id} className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
                  <CardContent className="p-4">
                    <div className="space-y-4">
                      {/* Tiket Preview Mini */}
                      <div className="relative">
                        <div 
                          className="h-32 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: tiket.warnaBg }}
                        >
                          <div className="text-center">
                            <Ticket className="h-8 w-8 mx-auto mb-2" style={{ color: tiket.warnaTema }} />
                            <p 
                              className="text-xs font-mono font-bold"
                              style={{ color: tiket.warnaText }}
                            >
                              {tiket.kodeTiket}
                            </p>
                          </div>
                        </div>
                        {tiket.printed && (
                          <div className="absolute top-2 right-2">
                            <Badge variant="secondary" className="text-xs">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Printed
                            </Badge>
                          </div>
                        )}
                      </div>

                      {/* Tiket Info */}
                      <div className="space-y-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-medium dark:text-white text-gray-900">{tiket.memberName}</p>
                            <p className="text-sm dark:text-gray-400 text-gray-500">{tiket.alatName}</p>
                          </div>
                          {getStatusBadge(tiket.status)}
                        </div>

                        <div className="text-sm space-y-1">
                          <div className="flex justify-between">
                            <span className="dark:text-gray-400 text-gray-500">Kode:</span>
                            <span className="font-mono dark:text-gray-300 text-gray-700">{tiket.kodeTransaksi}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="dark:text-gray-400 text-gray-500">Pinjam:</span>
                            <span className="dark:text-gray-300 text-gray-700">{formatDate(tiket.tanggalPinjam)}</span>
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-wrap gap-2 pt-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedTiket(tiket);
                            setIsPreviewOpen(true);
                          }}
                          className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900 flex-1 min-w-[80px]"
                        >
                          <Eye className="h-3 w-3 mr-1" />
                          <span className="hidden xs:inline">Preview</span>
                          {/* <span className="xs:hidden">👁</span> */}
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleCustomizeTiket(tiket)}
                          className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900 flex-1 min-w-[80px]"
                        >
                          <Palette className="h-3 w-3 mr-1" />
                          <span className="hidden xs:inline">Custom</span>
                          {/* <span className="xs:hidden">🎨</span> */}
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedTiket(tiket);
                            // Redirect to print page
                            window.open(`/tiket/print/${tiket.kodeTiket}`, '_blank');
                          }}
                          className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900 flex-1 min-w-[80px]"
                        >
                          <Download className="h-3 w-3 mr-1" />
                          <span className="hidden xs:inline">Print</span>
                          {/* <span className="xs:hidden">🖨</span> */}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Empty State */}
            {filteredData.length === 0 && (
              <div className="text-center py-12">
                <Ticket className="h-12 w-12 dark:text-gray-500 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium dark:text-white text-gray-900 mb-2">Tidak ada tiket</h3>
                <p className="dark:text-gray-400 text-gray-600">
                  {searchValue ? 'Tidak ada tiket yang cocok dengan pencarian Anda.' : 'Belum ada tiket yang tersedia.'}
                </p>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Preview Dialog */}
      <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
        <DialogContent className="dark:bg-zinc-900 bg-white dark:border-red-900/20 border-gray-200 max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="dark:text-white text-gray-900">Preview Tiket</DialogTitle>
          </DialogHeader>
          {selectedTiket && (
            <div className="space-y-4">
              {/* Mobile: Full Width */}
              <div className="lg:hidden">
                <div className="transform scale-90 origin-center">
                  <TiketPreview tiket={selectedTiket} />
                </div>
              </div>
              
              {/* Desktop: Normal Size */}
              <div className="hidden lg:block">
                <div className="transform scale-100">
                  <TiketPreview tiket={selectedTiket} />
                </div>
              </div>
              <div className="flex justify-end gap-3">
                <Button
                  variant="outline"
                  onClick={() => setIsPreviewOpen(false)}
                  className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                >
                  Tutup
                </Button>
                <Button
                  onClick={() => handlePrintTiket(selectedTiket)}
                  className="bg-red-600 text-white hover:bg-red-700"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Cetak Tiket
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Customize Dialog */}
      <Dialog open={isCustomizeOpen} onOpenChange={setIsCustomizeOpen}>
        <DialogContent className="dark:bg-zinc-900 bg-white dark:border-red-900/20 border-gray-200 max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="dark:text-white text-gray-900">Customisasi Tiket</DialogTitle>
          </DialogHeader>
          {selectedTiket && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Controls */}
              <div className="space-y-4">
                <h4 className="font-medium dark:text-white text-gray-900">Pengaturan Warna</h4>
                <div className="space-y-3">
                  <div className="space-y-2">
                    <label className="text-sm dark:text-gray-300 text-gray-700">Warna Tema</label>
                    <input
                      type="color"
                      value={selectedTiket.warnaTema}
                      onChange={(e) => {
                        selectedTiket.warnaTema = e.target.value;
                        setSelectedTiket({ ...selectedTiket });
                      }}
                      className="w-full h-10 rounded cursor-pointer"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm dark:text-gray-300 text-gray-700">Warna Background</label>
                    <input
                      type="color"
                      value={selectedTiket.warnaBg}
                      onChange={(e) => {
                        selectedTiket.warnaBg = e.target.value;
                        setSelectedTiket({ ...selectedTiket });
                      }}
                      className="w-full h-10 rounded cursor-pointer"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm dark:text-gray-300 text-gray-700">Warna Text</label>
                    <input
                      type="color"
                      value={selectedTiket.warnaText}
                      onChange={(e) => {
                        selectedTiket.warnaText = e.target.value;
                        setSelectedTiket({ ...selectedTiket });
                      }}
                      className="w-full h-10 rounded cursor-pointer"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm dark:text-gray-300 text-gray-700">Tema Preset</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { tema: '#dc2626', bg: '#fef2f2', text: '#991b1b', name: 'Merah' },
                      { tema: '#059669', bg: '#ecfdf5', text: '#064e3b', name: 'Hijau' },
                      { tema: '#7c3aed', bg: '#f3f0ff', text: '#5b21b6', name: 'Ungu' },
                      { tema: '#ea580c', bg: '#fff7ed', text: '#9a3412', name: 'Oranye' },
                      { tema: '#0891b2', bg: '#ecfeff', text: '#164e63', name: 'Biru' },
                    ].map((preset) => (
                      <button
                        key={preset.name}
                        onClick={() => {
                          selectedTiket.warnaTema = preset.tema;
                          selectedTiket.warnaBg = preset.bg;
                          selectedTiket.warnaText = preset.text;
                          setSelectedTiket({ ...selectedTiket });
                        }}
                        className="px-3 py-2 rounded-lg border dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900 text-sm hover:dark:bg-zinc-800 hover:bg-gray-100"
                      >
                        <div 
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: preset.tema }}
                        />
                        <span>{preset.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-4">
                  <Button
                    variant="outline"
                    onClick={() => setIsCustomizeOpen(false)}
                    className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                  >
                    Batal
                  </Button>
                  <Button
                    onClick={() => {
                      success('Tiket Dikustomisasi', 'Tiket berhasil dikustomisasi');
                      setIsCustomizeOpen(false);
                    }}
                    className="bg-red-600 text-white hover:bg-red-700"
                  >
                    <Palette className="h-4 w-4 mr-2" />
                    Simpan Customisasi
                  </Button>
                </div>
              </div>

              {/* Preview */}
              <div className="space-y-4">
                <h4 className="font-medium dark:text-white text-gray-900">Preview Tiket</h4>
                <div className="border dark:border-red-900/20 border-gray-200 rounded-lg p-4">
                  <TiketPreview tiket={selectedTiket} />
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Print Modal */}
      <Dialog open={isPrintModalOpen} onOpenChange={setIsPrintModalOpen}>
        <DialogContent className="dark:bg-zinc-900 bg-white dark:border-red-900/20 border-gray-200 max-w-4xl">
          <DialogHeader>
            <DialogTitle className="dark:text-white text-gray-900">Cetak Tiket</DialogTitle>
          </DialogHeader>
          {selectedTiket && <PrintModal tiket={selectedTiket} onClose={() => setIsPrintModalOpen(false)} />}
        </DialogContent>
      </Dialog>

      {/* Template Modal */}
      <Dialog open={isTemplateModalOpen} onOpenChange={setIsTemplateModalOpen}>
        <DialogContent className="dark:bg-zinc-900 bg-white dark:border-red-900/20 border-gray-200 max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="dark:text-white text-gray-900">Pilih Template Tiket</DialogTitle>
          </DialogHeader>
          <TemplateModal 
            onClose={() => setIsTemplateModalOpen(false)} 
            onSelect={(template) => {
              console.log('Template selected:', template);
            }}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
