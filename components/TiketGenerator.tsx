'use client';

import { useState } from 'react';
import { Ticket, Download, QrCode, Palette, CheckCircle, Scissors } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/contexts/ToastContext';

interface TiketGeneratorProps {
  isOpen: boolean;
  onClose: () => void;
  peminjamanData: {
    kodeTransaksi: string;
    memberName: string;
    memberEmail: string;
    alatName: string;
    alatKode: string;
    tanggalPinjam: string;
    tanggalKembali: string;
  };
}

interface TiketData {
  kodeTiket: string;
  qrCode: string;
  warnaTema: string;
  warnaBg: string;
  warnaText: string;
  createdAt: string;
}

export function TiketGenerator({ isOpen, onClose, peminjamanData }: TiketGeneratorProps) {
  const [tiketData, setTiketData] = useState<TiketData | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const { success, error, info } = useToast();

  const generateTiket = async () => {
    setIsGenerating(true);
    
    // Simulate tiket generation process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Generate unique ticket code
    const timestamp = new Date().getTime();
    const random = Math.floor(Math.random() * 1000);
    const kodeTiket = `TKT-${new Date().getFullYear()}-${String(random).padStart(3, '0')}`;
    
    // Generate QR code
    const qrCode = `${kodeTiket}-${peminjamanData.kodeTransaksi}`;
    
    // Random color theme
    const themes = [
      { tema: '#dc2626', bg: '#fef2f2', text: '#991b1b' },
      { tema: '#059669', bg: '#ecfdf5', text: '#064e3b' },
      { tema: '#7c3aed', bg: '#f3f0ff', text: '#5b21b6' },
      { tema: '#ea580c', bg: '#fff7ed', text: '#9a3412' },
      { tema: '#0891b2', bg: '#ecfeff', text: '#164e63' },
    ];
    const selectedTheme = themes[Math.floor(Math.random() * themes.length)];
    
    const newTiket: TiketData = {
      kodeTiket,
      qrCode,
      warnaTema: selectedTheme.tema,
      warnaBg: selectedTheme.bg,
      warnaText: selectedTheme.text,
      createdAt: new Date().toISOString(),
    };
    
    setTiketData(newTiket);
    setIsGenerating(false);
    setShowPreview(true);
    
    success('Tiket Berhasil Dibuat!', `Tiket ${kodeTiket} telah dibuat dan disimpan`);
  };

  const handlePrintTiket = () => {
    if (!tiketData) return;
    
    // Simulate print
    success('Tiket Dicetak', `Tiket ${tiketData.kodeTiket} berhasil dicetak`);
    
    // Close dialog after print
    onClose();
    setTiketData(null);
    setShowPreview(false);
  };

  const handleDownloadTiket = () => {
    if (!tiketData) return;
    
    // Simulate download
    success('Tiket Diunduh', `Tiket ${tiketData.kodeTiket} berhasil diunduh`);
  };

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

  const TiketPreview = ({ tiket }: { tiket: TiketData }) => {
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
                    <span className="text-sm font-medium" style={{ color: tiket.warnaText }}>{peminjamanData.memberName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm" style={{ color: tiket.warnaText }}>Alat:</span>
                    <span className="text-sm font-medium" style={{ color: tiket.warnaText }}>{peminjamanData.alatName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm" style={{ color: tiket.warnaText }}>Kode:</span>
                    <span className="text-sm font-medium" style={{ color: tiket.warnaText }}>{peminjamanData.alatKode}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm" style={{ color: tiket.warnaText }}>Pinjam:</span>
                  <span className="text-sm font-medium" style={{ color: tiket.warnaText }}>{formatDate(peminjamanData.tanggalPinjam)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm" style={{ color: tiket.warnaText }}>Kembali:</span>
                  <span className="text-sm font-medium" style={{ color: tiket.warnaText }}>{formatDate(peminjamanData.tanggalKembali)}</span>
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

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="dark:bg-zinc-900 bg-white dark:border-red-900/20 border-gray-200 max-w-4xl">
        <DialogHeader>
          <DialogTitle className="dark:text-white text-gray-900">Generate Tiket Peminjaman</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Peminjaman Info */}
          <Card className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-200">
            <CardHeader>
              <CardTitle className="dark:text-white text-gray-900 text-lg">Detail Peminjaman</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm dark:text-gray-400 text-gray-500">Kode Transaksi</p>
                  <p className="font-mono font-medium dark:text-white text-gray-900">{peminjamanData.kodeTransaksi}</p>
                </div>
                <div>
                  <p className="text-sm dark:text-gray-400 text-gray-500">Member</p>
                  <p className="font-medium dark:text-white text-gray-900">{peminjamanData.memberName}</p>
                </div>
                <div>
                  <p className="text-sm dark:text-gray-400 text-gray-500">Alat</p>
                  <p className="font-medium dark:text-white text-gray-900">{peminjamanData.alatName}</p>
                </div>
                <div>
                  <p className="text-sm dark:text-gray-400 text-gray-500">Kode Alat</p>
                  <p className="font-mono font-medium dark:text-white text-gray-900">{peminjamanData.alatKode}</p>
                </div>
                <div>
                  <p className="text-sm dark:text-gray-400 text-gray-500">Tanggal Pinjam</p>
                  <p className="font-medium dark:text-white text-gray-900">{formatDate(peminjamanData.tanggalPinjam)}</p>
                </div>
                <div>
                  <p className="text-sm dark:text-gray-400 text-gray-500">Tanggal Kembali</p>
                  <p className="font-medium dark:text-white text-gray-900">{formatDate(peminjamanData.tanggalKembali)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Generation Process */}
          {!tiketData && (
            <div className="text-center py-8">
              {isGenerating ? (
                <div className="space-y-4">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
                  <p className="dark:text-gray-300 text-gray-600">Sedang membuat tiket...</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm dark:text-gray-300 text-gray-600">Menyimpan data peminjaman</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm dark:text-gray-300 text-gray-600">Update status alat</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm dark:text-gray-300 text-gray-600">Mengurangi stok</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <div className="animate-pulse">
                        <Ticket className="h-4 w-4 text-red-600" />
                      </div>
                      <span className="text-sm dark:text-gray-300 text-gray-600">Generate tiket...</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="mx-auto w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center">
                    <Ticket className="h-8 w-8 text-red-600 dark:text-red-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium dark:text-white text-gray-900 mb-2">Siap Membuat Tiket</h3>
                    <p className="dark:text-gray-400 text-gray-600 text-sm mb-4">
                      Sistem akan membuat tiket peminjaman unik dengan QR code yang bisa discan untuk pengembalian.
                    </p>
                    <div className="space-y-2 text-left max-w-md mx-auto">
                      <div className="flex items-center gap-2 text-sm dark:text-gray-300 text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Simpan data peminjaman ke database</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm dark:text-gray-300 text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Update status alat menjadi "dipinjam"</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm dark:text-gray-300 text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Kurangi stok alat yang tersedia</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm dark:text-gray-300 text-gray-600">
                        <Ticket className="h-4 w-4 text-red-600" />
                        <span>Generate tiket dengan QR code unik</span>
                      </div>
                    </div>
                  </div>
                  <Button
                    onClick={generateTiket}
                    className="bg-red-600 text-white hover:bg-red-700"
                    disabled={isGenerating}
                  >
                    <Ticket className="h-4 w-4 mr-2" />
                    {isGenerating ? 'Membuat Tiket...' : 'Buat Tiket'}
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* Tiket Preview */}
          {tiketData && showPreview && (
            <div className="space-y-4">
              <div className="text-center">
                <h3 className="text-lg font-medium dark:text-white text-gray-900 mb-2">Tiket Berhasil Dibuat!</h3>
                <p className="dark:text-gray-400 text-gray-600 text-sm">
                  Tiket {tiketData.kodeTiket} telah dibuat dan siap untuk dicetak atau diunduh.
                </p>
              </div>
              
              <div className="border dark:border-red-900/20 border-gray-200 rounded-lg p-4">
                <TiketPreview tiket={tiketData} />
              </div>

              <div className="flex justify-center gap-3">
                <Button
                  variant="outline"
                  onClick={handleDownloadTiket}
                  className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Unduh Tiket
                </Button>
                <Button
                  onClick={handlePrintTiket}
                  className="bg-red-600 text-white hover:bg-red-700"
                >
                  <Ticket className="h-4 w-4 mr-2" />
                  Cetak Tiket
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
