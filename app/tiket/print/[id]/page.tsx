'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, Download, Printer, Settings, QrCode, CheckCircle, Scissors, Package, User, Calendar } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/contexts/ToastContext';

interface PrintPageProps {
  params: {
    id: string;
  };
}

// Mock data - dalam production ini akan diambil dari database
const getTiketData = (id: string) => {
  const mockData = {
    'TKT-2024-001': {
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
    'TKT-2024-002': {
      kodeTiket: 'TKT-2024-002',
      kodeTransaksi: 'TRX-002',
      memberName: 'Siti Nurhaliza',
      memberEmail: 'siti.nur@email.com',
      alatName: 'Mesin Gerinda Bosch',
      alatKode: 'TL-002',
      tanggalPinjam: '2024-01-16',
      tanggalKembali: '2024-01-21',
      status: 'active',
      qrCode: 'TKT-2024-002-TRX-002',
      warnaTema: '#059669',
      warnaBg: '#ecfdf5',
      warnaText: '#064e3b',
      createdAt: '2024-01-16T14:15:00',
      printed: false,
    },
  };
  
  return mockData[id] || null;
};

export default function PrintPage() {
  const params = useParams();
  const router = useRouter();
  const { success, error } = useToast();
  const [tiketData, setTiketData] = useState(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!params.id) return;
    
    const data = getTiketData(params.id as string);
    if (data) {
      setTiketData(data);
    } else {
      error('Tiket Tidak Ditemukan', 'Tiket dengan ID tersebut tidak ditemukan');
    }
  }, [params.id, error]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('id-ID');
  };

  const handlePrint = () => {
    setIsPrinting(true);
    
    // Simulate print process
    setTimeout(() => {
      window.print();
      setIsPrinting(false);
      success('Tiket Dicetak', `Tiket ${tiketData.kodeTiket} berhasil dicetak`);
    }, 1000);
  };

  const handleDownload = () => {
    // Simulate download
    success('Tiket Diunduh', `Tiket ${tiket.kodeTiket} berhasil diunduh`);
  };

  const TiketDesign = ({ tiket }: { tiket: any }) => {
    return (
      <div className="max-w-lg mx-auto print:max-w-full">
        {/* Tiket Container */}
        <div 
          className="relative rounded-lg shadow-2xl overflow-hidden print:shadow-none print:border-2 print:border-black"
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
                className="text-2xl font-bold mb-1"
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
                  className="text-3xl font-mono font-bold"
                  style={{ color: tiket.warnaTema }}
                >
                  {tiket.kodeTiket}
                </p>
              </div>

              <div className="border-t border-b border-dashed" style={{ borderColor: tiket.warnaTema, opacity: 0.3 }}>
                <div className="py-4 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium" style={{ color: tiket.warnaText }}>Member:</span>
                    <span className="text-sm font-medium" style={{ color: tiket.warnaText }}>{tiket.memberName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium" style={{ color: tiket.warnaText }}>Email:</span>
                    <span className="text-sm font-medium" style={{ color: tiket.warnaText }}>{tiket.memberEmail}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium" style={{ color: tiket.warnaText }}>Alat:</span>
                    <span className="text-sm font-medium" style={{ color: tiket.warnaText }}>{tiket.alatName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium" style={{ color: tiket.warnaText }}>Kode:</span>
                    <span className="text-sm font-mono font-medium" style={{ color: tiket.warnaText }}>{tiket.alatKode}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm font-medium" style={{ color: tiket.warnaText }}>Tanggal Pinjam:</span>
                  <span className="text-sm font-medium" style={{ color: tiket.warnaText }}>{formatDate(tiket.tanggalPinjam)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium" style={{ color: tiket.warnaText }}>Tanggal Kembali:</span>
                  <span className="text-sm font-medium" style={{ color: tiket.warnaText }}>{formatDate(tiket.tanggalKembali)}</span>
                </div>
              </div>
            </div>

            {/* QR Code */}
            <div className="text-center">
              <div className="inline-block p-4 bg-white rounded-lg">
                <QrCode className="h-32 w-32" style={{ color: tiket.warnaTema }} />
              </div>
              <p className="text-sm mt-2 font-mono" style={{ color: tiket.warnaText }}>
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

  if (!tiketData) {
    return (
      <div className="min-h-screen dark:bg-zinc-950 bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold dark:text-white text-gray-900 mb-4">Tiket Tidak Ditemukan</h1>
          <p className="dark:text-gray-400 text-gray-600 mb-6">
            Tiket dengan ID tersebut tidak ditemukan.
          </p>
          <Link href="/tiket">
            <Button className="bg-red-600 text-white hover:bg-red-700">
              Kembali ke Daftar Tiket
            </Button>
          </Link>
        </div>
      </div>
    );
  }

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
                <Package className="h-5 w-5 dark:text-red-400 text-red-600" />
                <div>
                  <h1 className="text-lg font-semibold dark:text-white text-gray-900">Print Tiket</h1>
                  <p className="text-sm dark:text-gray-400 text-gray-500">{tiketData.kodeTiket}</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={handleDownload}
                className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
              >
                <Download className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Download</span>
              </Button>
              <Button
                onClick={handlePrint}
                disabled={isPrinting}
                className="bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
              >
                <Printer className="h-4 w-4 mr-2" />
                {isPrinting ? 'Mencetak...' : 'Cetak'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Print Options */}
          <div className="lg:col-span-1">
            <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200 sticky top-8">
              <CardHeader>
                <CardTitle className="dark:text-white text-gray-900 flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Opsi Cetak
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="ukuran" className="dark:text-white text-gray-900">Ukuran Kertas</Label>
                    <Select value={printOptions.ukuranKertas} onValueChange={(value) => setPrintOptions(prev => ({ ...prev, ukuranKertas: value }))}>
                      <SelectTrigger className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="dark:bg-zinc-900 dark:border-red-900/30 border-gray-200">
                        <SelectItem value="a4">A4 (210 x 297 mm)</SelectItem>
                        <SelectItem value="a5">A5 (148 x 210 mm)</SelectItem>
                        <SelectItem value="letter">Letter (216 x 279 mm)</SelectItem>
                        <SelectItem value="legal">Legal (216 x 356 mm)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="orientasi" className="dark:text-white text-gray-900">Orientasi</Label>
                    <Select value={printOptions.orientasi} onValueChange={(value) => setPrintOptions(prev => ({ ...prev, orientasi: value }))}>
                      <SelectTrigger className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="dark:bg-zinc-900 dark:border-red-900/30 border-gray-200">
                        <SelectItem value="portrait">Portrait (Tegak)</SelectItem>
                        <SelectItem value="landscape">Landscape (Mendatar)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="jumlah" className="dark:text-white text-gray-900">Jumlah Tiket</Label>
                    <Input
                      id="jumlah"
                      type="number"
                      min="1"
                      max="10"
                      value={printOptions.jumlah}
                      onChange={(e) => setPrintOptions(prev => ({ ...prev, jumlah: parseInt(e.target.value) }))}
                      className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                    />
                  </div>

                  <div>
                    <Label htmlFor="kualitas" className="dark:text-white text-gray-900">Kualitas Cetak</Label>
                    <Select value={printOptions.kualitas} onValueChange={(value) => setPrintOptions(prev => ({ ...prev, kualitas: value }))}>
                      <SelectTrigger className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="dark:bg-zinc-900 dark:border-red-900/30 border-gray-200">
                        <SelectItem value="draft">Draft (Cepat)</SelectItem>
                        <SelectItem value="normal">Normal (Standar)</SelectItem>
                        <SelectItem value="high">High (Bagus)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Separator className="dark:border-red-900/20 border-gray-200" />

                <div className="space-y-4">
                  <h4 className="font-medium dark:text-white text-gray-900">Informasi Tiket</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm dark:text-gray-400 text-gray-500">Status:</span>
                      <Badge variant={tiketData.status === 'active' ? 'default' : 'secondary'}>
                        {tiketData.status === 'active' ? 'Aktif' : 'Selesai'}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm dark:text-gray-400 text-gray-500">Dibuat:</span>
                      <span className="text-sm dark:text-gray-300 text-gray-700">{formatDateTime(tiketData.createdAt)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm dark:text-gray-400 text-gray-500">Dicetak:</span>
                      <span className="text-sm dark:text-gray-300 text-gray-700">{tiketData.printed ? 'Sudah' : 'Belum'}</span>
                    </div>
                  </div>
                </div>

                <Separator className="dark:border-red-900/20 border-gray-200" />

                <div className="space-y-4">
                  <h4 className="font-medium dark:text-white text-gray-900">Preview Cetak</h4>
                  <div className="border dark:border-red-900/20 border-gray-200 rounded-lg p-4">
                    <div className="transform scale-50 origin-top">
                      <TiketDesign tiket={tiketData} />
                    </div>
                    <p className="text-center text-xs dark:text-gray-400 text-gray-500 mt-2">
                      Preview skala 50% dari ukuran asli
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tiket Preview */}
          <div className="lg:col-span-2">
            <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
              <CardHeader>
                <CardTitle className="dark:text-white text-gray-900">Preview Tiket</CardTitle>
              </CardHeader>
              <CardContent className="flex justify-center">
                <TiketDesign tiket={tiketData} />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Print Styles */}
      <style jsx>{`
        @media print {
          body {
            background: white !important;
            color: black !important;
          }
          
          .no-print {
            display: none !important;
          }
          
          .print\\:shadow-none {
            box-shadow: none !important;
          }
          
          .print\\:border-black {
            border-color: black !important;
          }
        }
      `}</style>
    </div>
  );
}
