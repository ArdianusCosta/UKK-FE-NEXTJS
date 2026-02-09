'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Trash2, AlertTriangle, Package, X } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge as BadgeComponent } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { useToast } from '@/contexts/ToastContext';

// Type definitions
interface Alat {
  id: number;
  kode: string;
  nama: string;
  kategori: string;
  merek: string;
  model: string;
  tahun: string;
  kondisi: string;
  lokasi: string;
  stok: number;
  status: string;
  gambar: string;
  deskripsi: string;
  riwayatPeminjaman: Array<{
    id: number;
    peminjam: string;
    tanggal: string;
    kembali: string | null;
    status: string;
  }>;
}

// Mock data
const mockAlatData = [
  {
    id: 1,
    kode: 'TL-001',
    nama: 'Bor Listrik Makita',
    kategori: 'Elektronik',
    merek: 'Makita',
    model: 'GBM 13 RE',
    tahun: '2023',
    kondisi: 'Baik',
    lokasi: 'Gudang A, Rak 1',
    stok: 5,
    status: 'tersedia',
    gambar: '/api/placeholder/100/100',
    deskripsi: 'Bor listrik profesional dengan kecepatan variabel, cocok untuk pekerjaan kayu dan metal.',
    riwayatPeminjaman: [
      { id: 1, peminjam: 'Ahmad Rizki', tanggal: '2024-01-10', kembali: '2024-01-15', status: 'selesai' },
      { id: 2, peminjam: 'Siti Nurhaliza', tanggal: '2024-01-16', kembali: '2024-01-20', status: 'selesai' },
    ]
  },
  {
    id: 2,
    kode: 'TL-002',
    nama: 'Mesin Gerinda Bosch',
    kategori: 'Elektronik',
    merek: 'Bosch',
    model: 'GWS 750',
    tahun: '2022',
    kondisi: 'Baik',
    lokasi: 'Gudang A, Rak 2',
    stok: 3,
    status: 'dipinjam',
    gambar: '/api/placeholder/100/100',
    deskripsi: 'Mesin gerinda tangan dengan motor 750W, ideal untuk cutting, grinding, dan polishing.',
    riwayatPeminjaman: [
      { id: 1, peminjam: 'Dewi Lestari', tanggal: '2024-01-05', kembali: '2024-01-10', status: 'selesai' },
      { id: 2, peminjam: 'Eko Prasetyo', tanggal: '2024-01-11', kembali: null, status: 'dipinjam' },
    ]
  },
];

export default function DeleteAlatPage() {
  const params = useParams();
  const router = useRouter();
  const { success, error } = useToast();
  const [alat, setAlat] = useState<Alat | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [confirmText, setConfirmText] = useState('');

  useEffect(() => {
    // Simulate API call
    const fetchAlat = async () => {
      setLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 500));
        const foundAlat = mockAlatData.find(a => a.id === parseInt(params.id as string));
        if (foundAlat) {
          setAlat(foundAlat);
        } else {
          error('Error', 'Alat tidak ditemukan');
          router.push('/alat');
        }
      } catch (err) {
        error('Error', 'Gagal memuat data alat');
      } finally {
        setLoading(false);
      }
    };

    fetchAlat();
  }, [params.id, router, error]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'tersedia':
        return <BadgeComponent className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Tersedia</BadgeComponent>;
      case 'dipinjam':
        return <BadgeComponent className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Dipinjam</BadgeComponent>;
      case 'maintenance':
        return <BadgeComponent className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Maintenance</BadgeComponent>;
      default:
        return <BadgeComponent variant="secondary">{status}</BadgeComponent>;
    }
  };

  const handleDelete = async () => {
    if (!alat || confirmText !== alat.nama) {
      error('Error', 'Nama alat tidak cocok');
      return;
    }

    setIsDeleting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Alat deleted:', alat);
      success('Alat Berhasil Dihapus', `${alat.nama} telah dihapus dari inventaris`);
      
      // Redirect to alat list
      router.push('/alat');
      
    } catch (err) {
      error('Error', 'Gagal menghapus alat. Silakan coba lagi.');
    } finally {
      setIsDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen dark:bg-zinc-950 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 dark:bg-zinc-800 rounded w-1/4 mb-4"></div>
            <div className="h-32 bg-gray-200 dark:bg-zinc-800 rounded mb-8"></div>
            <div className="h-64 bg-gray-200 dark:bg-zinc-800 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!alat) {
    return (
      <div className="min-h-screen dark:bg-zinc-950 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <AlertTriangle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold dark:text-white text-gray-900 mb-2">Alat Tidak Ditemukan</h2>
            <p className="text-gray-500 dark:text-gray-400 mb-4">Alat yang Anda cari tidak tersedia.</p>
            <Link href="/alat">
              <Button className="bg-red-600 text-white hover:bg-red-700">
                Kembali ke Daftar Alat
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const activeLoans = alat.riwayatPeminjaman.filter(r => r.status === 'dipinjam').length;

  return (
    <div className="min-h-screen dark:bg-zinc-950 bg-white">
      {/* Header */}
      <div className="dark:bg-zinc-900 bg-white border-b dark:border-red-900/20 border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link href={`/alat/${params.id}`} className="flex items-center gap-2 text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
                <ArrowLeft className="h-5 w-5" />
                <span className="dark:text-white text-gray-900">Kembali</span>
              </Link>
              <div className="flex items-center gap-2">
                <Trash2 className="h-5 w-5 dark:text-red-400 text-red-600" />
                <div>
                  <h1 className="text-lg font-semibold dark:text-white text-gray-900">Hapus Alat</h1>
                  <p className="text-sm dark:text-gray-400 text-gray-500">Konfirmasi penghapusan alat peminjaman</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Warning Alert */}
          <Card className="border-red-200 dark:border-red-900/30 bg-red-50 dark:bg-red-900/10">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <AlertTriangle className="h-6 w-6 text-red-600 dark:text-red-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-red-900 dark:text-red-100 mb-2">
                    Peringatan: Tindakan Tidak Dapat Dibatalkan
                  </h3>
                  <p className="text-red-700 dark:text-red-300 mb-4">
                    Menghapus alat akan menghapus semua data terkait secara permanen. Tindakan ini tidak dapat dibatalkan.
                  </p>
                  {activeLoans > 0 && (
                    <div className="bg-red-100 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 mb-4">
                      <p className="text-red-800 dark:text-red-200 text-sm">
                        <strong>Perhatian:</strong> Ada {activeLoans} peminjaman yang masih aktif untuk alat ini. 
                        Pastikan semua peminjaman telah dikembalikan sebelum menghapus alat.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Alat Information */}
          <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
            <CardHeader>
              <CardTitle className="dark:text-white text-gray-900">Informasi Alat yang Akan Dihapus</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gray-200 dark:bg-zinc-800 rounded-lg flex items-center justify-center">
                  <Package className="h-8 w-8 text-gray-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold dark:text-white text-gray-900">{alat.nama}</h3>
                  <p className="text-gray-500 dark:text-gray-400 mb-2">{alat.kode}</p>
                  <div className="flex items-center gap-2 mb-4">
                    {getStatusBadge(alat.status)}
                    <span className="text-sm text-gray-500 dark:text-gray-400">Stok: {alat.stok}</span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Kategori:</span>
                      <span className="ml-2 dark:text-white text-gray-900">{alat.kategori}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Merek:</span>
                      <span className="ml-2 dark:text-white text-gray-900">{alat.merek}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Model:</span>
                      <span className="ml-2 dark:text-white text-gray-900">{alat.model}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Lokasi:</span>
                      <span className="ml-2 dark:text-white text-gray-900">{alat.lokasi}</span>
                    </div>
                  </div>
                  
                  <Separator className="dark:border-red-900/20 border-gray-200 my-4" />
                  
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">Deskripsi:</span>
                    <p className="mt-1 dark:text-gray-300 text-gray-700">{alat.deskripsi}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Confirmation Form */}
          <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
            <CardHeader>
              <CardTitle className="dark:text-white text-gray-900">Konfirmasi Penghapusan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label htmlFor="confirmText" className="block text-sm font-medium dark:text-gray-300 text-gray-700 mb-2">
                  Ketik nama alat untuk konfirmasi:
                </label>
                <Input
                  id="confirmText"
                  type="text"
                  value={confirmText}
                  onChange={(e) => setConfirmText(e.target.value)}
                  placeholder={`Masukkan "${alat.nama}"`}
                  className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300"
                />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Ini diperlukan untuk mencegah penghapusan yang tidak disengaja
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-zinc-800 border dark:border-red-900/20 border-gray-200 rounded-lg p-4">
                <h4 className="font-medium dark:text-white text-gray-900 mb-2">Data yang akan dihapus:</h4>
                <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                  <li>• Informasi dasar alat</li>
                  <li>• Spesifikasi dan deskripsi</li>
                  <li>• Riwayat peminjaman</li>
                  <li>• Gambar dan dokumen terkait</li>
                </ul>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  onClick={handleDelete}
                  disabled={isDeleting || confirmText !== alat.nama || activeLoans > 0}
                  className="flex-1 bg-red-600 text-white hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isDeleting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                      Menghapus...
                    </>
                  ) : (
                    <>
                      <Trash2 className="h-4 w-4 mr-2" />
                      Hapus Alat
                    </>
                  )}
                </Button>
                <Link href={`/alat/${params.id}`}>
                  <Button variant="outline" className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900">
                    Batal
                  </Button>
                </Link>
              </div>

              {activeLoans > 0 && (
                <p className="text-sm text-red-600 dark:text-red-400 text-center">
                  Tidak dapat menghapus alat yang masih dipinjam
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
