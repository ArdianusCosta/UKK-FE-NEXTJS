'use client';

import { useState, useEffect, useRef } from 'react';
import { Camera, X, RotateCcw, Package, Calendar, User, CheckCircle, AlertCircle, Clock, Search } from 'lucide-react';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/contexts/ToastContext';

// Mock data untuk peminjaman aktif
interface Peminjaman {
  id: number;
  kodeTransaksi: string;
  memberName: string;
  memberEmail: string;
  alatName: string;
  alatKode: string;
  tanggalPinjam: string;
  tanggalKembali: string;
  status: string;
  keterlambatan: number;
  denda: number;
  qrCode: string;
}

const mockPeminjamanData: Peminjaman[] = [
  {
    id: 1,
    kodeTransaksi: 'TRX-001',
    memberName: 'Ahmad Rizki',
    memberEmail: 'ahmad.rizki@email.com',
    alatName: 'Bor Listrik Makita',
    alatKode: 'TL-001',
    tanggalPinjam: '2024-01-15',
    tanggalKembali: '2024-01-20',
    status: 'dipinjam',
    keterlambatan: 0,
    denda: 0,
    qrCode: 'TRX-001-TL-001-AHMAD',
  },
  {
    id: 2,
    kodeTransaksi: 'TRX-002',
    memberName: 'Siti Nurhaliza',
    memberEmail: 'siti.nur@email.com',
    alatName: 'Mesin Gerinda Bosch',
    alatKode: 'TL-002',
    tanggalPinjam: '2024-01-16',
    tanggalKembali: '2024-01-21',
    status: 'dipinjam',
    keterlambatan: 1,
    denda: 10000,
    qrCode: 'TRX-002-TL-002-SITI',
  },
  {
    id: 3,
    kodeTransaksi: 'TRX-003',
    memberName: 'Budi Santoso',
    memberEmail: 'budi.santoso@email.com',
    alatName: 'Palu Godam',
    alatKode: 'TL-003',
    tanggalPinjam: '2024-01-17',
    tanggalKembali: '2024-01-24',
    status: 'dipinjam',
    keterlambatan: 0,
    denda: 0,
    qrCode: 'TRX-003-TL-003-BUDI',
  },
];

export default function PengembalianPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [scannedResult, setScannedResult] = useState('');
  const [selectedPeminjaman, setSelectedPeminjaman] = useState<Peminjaman | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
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

  // Filter data based on search
  const filteredData = mockPeminjamanData.filter(item => 
    item.kodeTransaksi.toLowerCase().includes(searchValue.toLowerCase()) ||
    item.memberName.toLowerCase().includes(searchValue.toLowerCase()) ||
    item.alatName.toLowerCase().includes(searchValue.toLowerCase()) ||
    item.alatKode.toLowerCase().includes(searchValue.toLowerCase())
  );

  const startCamera = async () => {
    try {
      setCameraActive(true);
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
      }
    } catch (err) {
      console.error('Error accessing camera:', err);
      setCameraActive(false);
      
      // Show user-friendly error message
      if (err instanceof Error && err.name === 'NotAllowedError') {
        error(
          'Tidak dapat mengakses kamera',
          'Silakan berikan izin kamera atau gunakan input manual'
        );
      } else if (err instanceof Error && err.name === 'NotFoundError') {
        error(
          'Kamera tidak ditemukan',
          'Silakan gunakan input manual untuk memasukkan kode QR'
        );
      } else {
        error(
          'Error kamera',
          'Silakan gunakan input manual untuk memasukkan kode QR'
        );
      }
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track: MediaStreamTrack) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  const handleScanResult = (result: string) => {
    setScannedResult(result);
    setIsProcessing(true);
    
    // Simulate processing
    setTimeout(() => {
      const found = mockPeminjamanData.find(item => item.qrCode === result);
      if (found) {
        setSelectedPeminjaman(found);
        setIsScannerOpen(false);
        stopCamera();
        info('QR Code berhasil dipindai', `Data ${found.alatName} ditemukan`);
      } else {
        error('QR Code tidak ditemukan', 'Kode QR tidak terdaftar dalam sistem');
      }
      setIsProcessing(false);
    }, 1500);
  };

  const handleManualInput = () => {
    const result = prompt('Masukkan kode QR secara manual:');
    if (result) {
      handleScanResult(result);
    }
  };

  const handleKembalikan = () => {
    if (selectedPeminjaman) {
      // TODO: Implement pengembalian logic
      console.log('Mengembalikan:', selectedPeminjaman);
      success(
        'Pengembalian Berhasil',
        `${selectedPeminjaman.alatName} berhasil dikembalikan!`
      );
      setSelectedPeminjaman(null);
      setScannedResult('');
    }
  };

  const getStatusBadge = (status: string, keterlambatan: number) => {
    if (keterlambatan > 0) {
      return (
        <Badge variant="destructive" className="flex items-center gap-1">
          <AlertCircle className="h-3 w-3" />
          <span>Terlambat {keterlambatan} hari</span>
        </Badge>
      );
    }
    
    return (
      <Badge variant="secondary" className="flex items-center gap-1">
        <Clock className="h-3 w-3" />
        <span>Dipinjam</span>
      </Badge>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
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
                <h1 className="text-3xl font-bold dark:text-white text-gray-900">Pengembalian Alat</h1>
                <p className="dark:text-gray-400 text-gray-600">Scan QR code atau cari data peminjaman untuk pengembalian</p>
              </div>
              
              <div className="flex items-center gap-3">
                <Button 
                  onClick={() => setIsScannerOpen(true)}
                  className="bg-red-600 text-white hover:bg-red-700 transition-colors shadow-[0_0_15px_rgba(220,38,38,0.3)]"
                >
                  <Camera className="h-4 w-4 mr-2" />
                  Scan QR Code
                </Button>
              </div>
            </div>

            {/* Search Section */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center gap-2 dark:bg-zinc-900 bg-gray-100 rounded-lg px-4 py-2 dark:border-red-900/20 border-gray-300 border flex-1 max-w-md">
                <Search className="h-4 w-4 dark:text-gray-400 text-gray-500" />
                <input
                  type="text"
                  placeholder="Cari transaksi, member, atau alat..."
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  className="bg-transparent outline-none text-sm dark:text-white text-gray-900 dark:placeholder-gray-500 placeholder-gray-400 w-full"
                />
              </div>
            </div>

            {/* Selected Peminjaman Card */}
            {selectedPeminjaman && (
              <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200 border-2 border-green-500">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="dark:text-white text-gray-900 flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      Data Peminjaman Ditemukan
                    </CardTitle>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedPeminjaman(null)}
                      className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm dark:text-gray-400 text-gray-500">Kode Transaksi</p>
                        <p className="font-mono font-medium dark:text-white text-gray-900">{selectedPeminjaman.kodeTransaksi}</p>
                      </div>
                      <div>
                        <p className="text-sm dark:text-gray-400 text-gray-500">Member</p>
                        <p className="font-medium dark:text-white text-gray-900">{selectedPeminjaman.memberName}</p>
                        <p className="text-sm dark:text-gray-400 text-gray-500">{selectedPeminjaman.memberEmail}</p>
                      </div>
                      <div>
                        <p className="text-sm dark:text-gray-400 text-gray-500">Alat</p>
                        <p className="font-medium dark:text-white text-gray-900">{selectedPeminjaman.alatName}</p>
                        <p className="text-sm dark:text-gray-400 text-gray-500">Kode: {selectedPeminjaman.alatKode}</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm dark:text-gray-400 text-gray-500">Tanggal Pinjam</p>
                        <p className="font-medium dark:text-white text-gray-900">{formatDate(selectedPeminjaman.tanggalPinjam)}</p>
                      </div>
                      <div>
                        <p className="text-sm dark:text-gray-400 text-gray-500">Tanggal Kembali</p>
                        <p className="font-medium dark:text-white text-gray-900">{formatDate(selectedPeminjaman.tanggalKembali)}</p>
                      </div>
                      <div>
                        <p className="text-sm dark:text-gray-400 text-gray-500">Status</p>
                        {getStatusBadge(selectedPeminjaman.status, selectedPeminjaman.keterlambatan)}
                      </div>
                      {selectedPeminjaman.denda > 0 && (
                        <div>
                          <p className="text-sm dark:text-gray-400 text-gray-500">Denda</p>
                          <p className="font-medium text-red-600 dark:text-red-400">{formatCurrency(selectedPeminjaman.denda)}</p>
                        </div>
                      )}
                    </div>
                  </div>
                  <Separator className="dark:border-red-900/20 border-gray-200" />
                  <div className="flex justify-end">
                    <Button 
                      onClick={handleKembalikan}
                      className="bg-green-600 text-white hover:bg-green-700"
                    >
                      <RotateCcw className="h-4 w-4 mr-2" />
                      Proses Pengembalian
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Daftar Peminjaman */}
            <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
              <CardHeader className="pb-4">
                <CardTitle className="dark:text-white text-gray-900">
                  Daftar Peminjaman Aktif ({filteredData.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredData.map((item) => (
                    <Card key={item.id} className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-200">
                      <CardContent className="p-4">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                          <div className="space-y-2">
                            <div className="flex items-center gap-3">
                              <Package className="h-5 w-5 dark:text-red-400 text-red-600" />
                              <div>
                                <p className="font-medium dark:text-white text-gray-900">{item.alatName}</p>
                                <p className="text-sm dark:text-gray-400 text-gray-500">Kode: {item.alatKode}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 text-sm dark:text-gray-400 text-gray-500">
                              <User className="h-4 w-4" />
                              <span>{item.memberName}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm dark:text-gray-400 text-gray-500">
                              <Calendar className="h-4 w-4" />
                              <span>{formatDate(item.tanggalPinjam)}</span>
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            {getStatusBadge(item.status, item.keterlambatan)}
                            <Button
                              size="sm"
                              onClick={() => setSelectedPeminjaman(item)}
                              className="dark:bg-red-600 dark:hover:bg-red-700 bg-red-600 text-white hover:bg-red-700"
                            >
                              Pilih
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
                    <Package className="h-12 w-12 dark:text-gray-500 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium dark:text-white text-gray-900 mb-2">Tidak ada peminjaman aktif</h3>
                    <p className="dark:text-gray-400 text-gray-600">
                      {searchValue ? 'Tidak ada peminjaman yang cocok dengan pencarian Anda.' : 'Tidak ada peminjaman yang sedang berlangsung.'}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>

      {/* QR Scanner Dialog */}
      <Dialog open={isScannerOpen} onOpenChange={setIsScannerOpen}>
        <DialogContent className="dark:bg-zinc-900 bg-white dark:border-red-900/20 border-gray-200 max-w-md">
          <DialogHeader>
            <DialogTitle className="dark:text-white text-gray-900">Scan QR Code</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            {/* Camera View */}
            <div className="relative aspect-square dark:bg-zinc-800 bg-gray-100 rounded-lg overflow-hidden">
              {cameraActive ? (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-full">
                  <Camera className="h-12 w-12 dark:text-gray-500 text-gray-400 mb-4" />
                  <p className="text-sm dark:text-gray-400 text-gray-500 text-center px-4">
                    Klik "Mulai Scan" untuk mengaktifkan kamera
                  </p>
                </div>
              )}
              
              {/* Scanner Overlay */}
              {cameraActive && (
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute inset-0 border-2 border-red-500 rounded-lg"></div>
                  <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-red-500 transform -translate-y-1/2"></div>
                  <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-red-500 transform -translate-x-1/2"></div>
                </div>
              )}
            </div>

            {/* Manual Input */}
            <div className="space-y-2">
              <label className="text-sm font-medium dark:text-white text-gray-900">Atau masukkan kode manual:</label>
              <Input
                placeholder="Masukkan kode QR"
                value={scannedResult}
                onChange={(e) => setScannedResult(e.target.value)}
                className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              {!cameraActive ? (
                <Button
                  onClick={startCamera}
                  className="flex-1 bg-red-600 text-white hover:bg-red-700"
                >
                  <Camera className="h-4 w-4 mr-2" />
                  Mulai Scan
                </Button>
              ) : (
                <Button
                  onClick={stopCamera}
                  variant="outline"
                  className="flex-1 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                >
                  <X className="h-4 w-4 mr-2" />
                  Stop Camera
                </Button>
              )}
              
              <Button
                onClick={() => scannedResult && handleScanResult(scannedResult)}
                disabled={!scannedResult || isProcessing}
                className="flex-1 bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
              >
                {isProcessing ? 'Memproses...' : 'Proses'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
