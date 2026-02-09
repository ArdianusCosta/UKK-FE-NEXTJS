'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, Plus, Search, User, Package, Calendar, CheckCircle, AlertCircle, Clock, QrCode, Download, Settings, Palette } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/contexts/ToastContext';

// Mock data
const mockMembers = [
  { id: 1, nama: 'Ahmad Rizki', email: 'ahmad.rizki@email.com', phone: '08123456789', status: 'active' },
  { id: 2, nama: 'Siti Nurhaliza', email: 'siti@email.com', phone: '08234567890', status: 'active' },
  { id: 3, nama: 'Budi Santoso', email: 'budi@email.com', phone: '08345678901', status: 'active' },
  { id: 4, nama: 'Dewi Lestari', email: 'dewi@email.com', phone: '08456789012', status: 'inactive' },
];

const mockAlat = [
  { id: 1, nama: 'Bor Listrik Makita', kode: 'TL-001', kategori: 'Power Tools', stok: 5, status: 'available' },
  { id: 2, nama: 'Gerinda Tangan Bosch', kode: 'TL-002', kategori: 'Power Tools', stok: 3, status: 'available' },
  { id: 3, nama: 'Palu 5kg', kode: 'TL-003', kategori: 'Hand Tools', stok: 10, status: 'available' },
  { id: 4, nama: 'Meteran 50m', kode: 'TL-004', kategori: 'Measurement', stok: 2, status: 'borrowed' },
];

const templates = [
  { tema: '#dc2626', bg: '#fef2f2', text: '#991b1b', name: 'Merah' },
  { tema: '#059669', bg: '#ecfdf5', text: '#064e3b', name: 'Hijau' },
  { tema: '#7c3aed', bg: '#f3f0ff', text: '#5b21b6', name: 'Ungu' },
  { tema: '#ea580c', bg: '#fff7ed', text: '#9a3412', name: 'Oranye' },
  { tema: '#0891b2', bg: '#ecfeff', text: '#164e63', name: 'Biru' },
];

export default function BuatTiketPage() {
  const router = useRouter();
  const { success, error, info } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(templates[0]);
  const [generatedTiket, setGeneratedTiket] = useState(null);
  
  // Form data
  const [formData, setFormData] = useState({
    memberId: '',
    alatId: '',
    tanggalPinjam: '',
    tanggalKembali: '',
    keterangan: '',
  });

  const [errors, setErrors] = useState({});

  // Generate transaction code
  const generateKodeTransaksi = () => {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `TRX-${timestamp}-${random}`;
  };

  // Generate ticket code
  const generateKodeTiket = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const random = Math.floor(Math.random() * 1000);
    return `TKT-${year}${month}${day}-${random}`;
  };

  // Handle form input changes
  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.memberId) newErrors.memberId = 'Member harus dipilih';
    if (!formData.alatId) newErrors.alatId = 'Alat harus dipilih';
    if (!formData.tanggalPinjam) newErrors.tanggalPinjam = 'Tanggal pinjam harus diisi';
    if (!formData.tanggalKembali) newErrors.tanggalKembali = 'Tanggal kembali harus diisi';
    
    if (formData.tanggalPinjam && formData.tanggalKembali) {
      const pinjamDate = new Date(formData.tanggalPinjam);
      const kembaliDate = new Date(formData.tanggalKembali);
      if (kembaliDate <= pinjamDate) {
        newErrors.tanggalKembali = 'Tanggal kembali harus setelah tanggal pinjam';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      error('Form Error', 'Mohon lengkapi semua field yang diperlukan');
      return;
    }

    setIsGenerating(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Get member and alat data
      const member = mockMembers.find(m => m.id === parseInt(formData.memberId));
      const alat = mockAlat.find(a => a.id === parseInt(formData.alatId));
      
      // Generate ticket data
      const kodeTiket = generateKodeTiket();
      const kodeTransaksi = generateKodeTransaksi();
      
      const tiketData = {
        kodeTiket,
        kodeTransaksi,
        memberName: member.nama,
        memberEmail: member.email,
        alatName: alat.nama,
        alatKode: alat.kode,
        tanggalPinjam: formData.tanggalPinjam,
        tanggalKembali: formData.tanggalKembali,
        keterangan: formData.keterangan,
        status: 'active',
        qrCode: `${kodeTiket}-${kodeTransaksi}`,
        warnaTema: selectedTemplate.tema,
        warnaBg: selectedTemplate.bg,
        warnaText: selectedTemplate.text,
        createdAt: new Date().toISOString(),
        printed: false,
      };
      
      setGeneratedTiket(tiketData);
      success('Tiket Berhasil Dibuat', `Tiket ${kodeTiket} telah berhasil dibuat`);
      
    } catch (err) {
      error('Error', 'Gagal membuat tiket. Silakan coba lagi.');
    } finally {
      setIsGenerating(false);
    }
  };

  // Handle print ticket
  const handlePrintTiket = () => {
    if (generatedTiket) {
      // Open print page in new tab
      window.open(`/tiket/print/${generatedTiket.kodeTiket}`, '_blank');
      success('Print Dibuka', 'Halaman print dibuka di tab baru');
    }
  };

  // Handle download ticket
  const handleDownloadTiket = () => {
    if (generatedTiket) {
      // Simulate download
      success('Download Berhasil', `Tiket ${generatedTiket.kodeTiket} berhasil diunduh`);
    }
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Tiket Preview Component
  const TiketPreview = ({ tiket }) => {
    if (!tiket) return null;
    
    return (
      <div className="max-w-md mx-auto">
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
                  <Package className="h-8 w-8 text-white" />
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
                    <span className="text-sm font-mono font-medium" style={{ color: tiket.warnaText }}>{tiket.alatKode}</span>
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
                <div className="h-24 w-24" style={{ backgroundColor: tiket.warnaTema }} />
              </div>
              <p className="text-xs mt-2 font-mono" style={{ color: tiket.warnaText }}>
                {tiket.qrCode}
              </p>
            </div>

            {/* Footer */}
            <div className="mt-6 pt-4 border-t" style={{ borderColor: tiket.warnaTema, opacity: 0.3 }}>
              <div className="flex justify-between items-center">
                <p className="text-xs" style={{ color: tiket.warnaText }}>
                  Dibuat: {new Date(tiket.createdAt).toLocaleString('id-ID')}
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
                <div className="h-4 w-4" style={{ color: tiket.warnaTema }} />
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

  return (
    <div className="min-h-screen dark:bg-zinc-950 bg-white">
      {/* Header */}
      <div className="dark:bg-zinc-900 bg-white border-b dark:border-red-900/20 border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link href="/tiket" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
                <ArrowLeft className="h-5 w-5" />
                <span className="dark:text-white text-gray-900">Kembali</span>
              </Link>
              <div className="flex items-center gap-2">
                <Plus className="h-5 w-5 dark:text-red-400 text-red-600" />
                <div>
                  <h1 className="text-lg font-semibold dark:text-white text-gray-900">Buat Tiket Baru</h1>
                  <p className="text-sm dark:text-gray-400 text-gray-500">Form pembuatan tiket peminjaman</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="space-y-6">
            <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
              <CardHeader>
                <CardTitle className="dark:text-white text-gray-900">Informasi Peminjaman</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="memberId" className="dark:text-gray-300 text-gray-700">Member</Label>
                  <Select value={formData.memberId} onValueChange={(value) => handleInputChange('memberId', value)}>
                    <SelectTrigger className={errors.memberId ? 'border-red-500' : ''}>
                      <SelectValue placeholder="Pilih member" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockMembers.map((member) => (
                        <SelectItem key={member.id} value={member.id.toString()}>
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4" />
                            <div>
                              <div className="font-medium">{member.nama}</div>
                              <div className="text-sm text-gray-500">{member.email}</div>
                            </div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.memberId && <p className="text-sm text-red-500">{errors.memberId}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="alatId" className="dark:text-gray-300 text-gray-700">Alat</Label>
                  <Select value={formData.alatId} onValueChange={(value) => handleInputChange('alatId', value)}>
                    <SelectTrigger className={errors.alatId ? 'border-red-500' : ''}>
                      <SelectValue placeholder="Pilih alat" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockAlat.map((alat) => (
                        <SelectItem key={alat.id} value={alat.id.toString()} disabled={alat.status !== 'available'}>
                          <div className="flex items-center gap-2">
                            <Package className="h-4 w-4" />
                            <div>
                              <div className="font-medium">{alat.nama}</div>
                              <div className="text-sm text-gray-500">{alat.kode} - Stok: {alat.stok}</div>
                            </div>
                            {alat.status === 'available' ? (
                              <Badge variant="secondary" className="ml-auto">Tersedia</Badge>
                            ) : (
                              <Badge variant="destructive" className="ml-auto">Dipinjam</Badge>
                            )}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.alatId && <p className="text-sm text-red-500">{errors.alatId}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="tanggalPinjam" className="dark:text-gray-300 text-gray-700">Tanggal Pinjam</Label>
                    <Input
                      id="tanggalPinjam"
                      type="date"
                      value={formData.tanggalPinjam}
                      onChange={(e) => handleInputChange('tanggalPinjam', e.target.value)}
                      className={errors.tanggalPinjam ? 'border-red-500' : ''}
                    />
                    {errors.tanggalPinjam && <p className="text-sm text-red-500">{errors.tanggalPinjam}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="tanggalKembali" className="dark:text-gray-300 text-gray-700">Tanggal Kembali</Label>
                    <Input
                      id="tanggalKembali"
                      type="date"
                      value={formData.tanggalKembali}
                      onChange={(e) => handleInputChange('tanggalKembali', e.target.value)}
                      className={errors.tanggalKembali ? 'border-red-500' : ''}
                    />
                    {errors.tanggalKembali && <p className="text-sm text-red-500">{errors.tanggalKembali}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="keterangan" className="dark:text-gray-300 text-gray-700">Keterangan</Label>
                  <Textarea
                    id="keterangan"
                    placeholder="Tambahkan keterangan (opsional)"
                    value={formData.keterangan}
                    onChange={(e) => handleInputChange('keterangan', e.target.value)}
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
              <CardHeader>
                <CardTitle className="dark:text-white text-gray-900">Template Tiket</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {templates.map((template) => (
                    <button
                      key={template.name}
                      onClick={() => setSelectedTemplate(template)}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        selectedTemplate.name === template.name
                          ? 'border-red-500 ring-2 ring-red-200'
                          : 'dark:border-red-900/30 border-gray-300 hover:dark:border-red-900/50 hover:border-gray-400'
                      }`}
                    >
                      <div 
                        className="w-full h-8 rounded mb-2"
                        style={{ backgroundColor: template.tema }}
                      />
                      <span className="text-sm dark:text-white text-gray-900">{template.name}</span>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3">
              <Button
                type="button"
                onClick={handleSubmit}
                disabled={isGenerating}
                className="flex-1 bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    Membuat Tiket...
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4 mr-2" />
                    Buat Tiket
                  </>
                )}
              </Button>
              <Link href="/tiket">
                <Button variant="outline" className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900">
                  Batal
                </Button>
              </Link>
            </div>
          </div>

          {/* Preview Section */}
          <div className="space-y-6">
            <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
              <CardHeader>
                <CardTitle className="dark:text-white text-gray-900">Preview Tiket</CardTitle>
              </CardHeader>
              <CardContent>
                {generatedTiket ? (
                  <div className="space-y-4">
                    <TiketPreview tiket={generatedTiket} />
                    <div className="flex gap-3">
                      <Button
                        onClick={handlePrintTiket}
                        className="flex-1 bg-red-600 text-white hover:bg-red-700"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Cetak
                      </Button>
                      <Button
                        onClick={handleDownloadTiket}
                        variant="outline"
                        className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-zinc-800 flex items-center justify-center">
                      <Package className="h-8 w-8 text-gray-400" />
                    </div>
                    <p className="text-gray-500 dark:text-gray-400">
                      Isi form dan klik "Buat Tiket" untuk melihat preview
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
