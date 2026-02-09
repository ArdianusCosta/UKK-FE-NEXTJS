'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Edit, Trash2, Package, Wrench, Calendar, MapPin, Badge, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge as BadgeComponent } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/contexts/ToastContext';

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
    deskripsi: 'Bor listrik profesional dengan kecepatan variabel, cocok untuk pekerjaan kayu dan metal. Dilengkapi dengan LED light dan chuck 13mm.',
    spesifikasi: {
      daya: '720W',
      kecepatan: '0-2,800 rpm',
      chuck: '13mm',
      berat: '2.1kg',
      dimensi: '285 x 80 x 235mm'
    },
    riwayatPeminjaman: [
      { id: 1, peminjam: 'Ahmad Rizki', tanggal: '2024-01-10', kembali: '2024-01-15', status: 'selesai' },
      { id: 2, peminjam: 'Siti Nurhaliza', tanggal: '2024-01-16', kembali: '2024-01-20', status: 'selesai' },
      { id: 3, peminjam: 'Budi Santoso', tanggal: '2024-01-21', kembali: null, status: 'dipinjam' },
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
    spesifikasi: {
      daya: '750W',
      kecepatan: '11,000 rpm',
      disc: '100mm',
      berat: '1.9kg',
      dimensi: '285 x 80 x 120mm'
    },
    riwayatPeminjaman: [
      { id: 1, peminjam: 'Dewi Lestari', tanggal: '2024-01-05', kembali: '2024-01-10', status: 'selesai' },
      { id: 2, peminjam: 'Eko Prasetyo', tanggal: '2024-01-11', kembali: null, status: 'dipinjam' },
    ]
  },
];

export default function AlatDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { success, error } = useToast();
  const [alat, setAlat] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    const fetchAlat = async () => {
      setLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 500));
        const foundAlat = mockAlatData.find(a => a.id === parseInt(params.id));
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

  const handleEdit = () => {
    router.push(`/alat/${alat.id}/edit`);
  };

  const handleDelete = () => {
    router.push(`/alat/${alat.id}/delete`);
  };

  const getStatusBadge = (status) => {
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

  const getKondisiBadge = (kondisi) => {
    switch (kondisi) {
      case 'Baik':
        return <BadgeComponent className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Baik</BadgeComponent>;
      case 'Sedang':
        return <BadgeComponent className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">Sedang</BadgeComponent>;
      case 'Rusak':
        return <BadgeComponent className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Rusak</BadgeComponent>;
      default:
        return <BadgeComponent variant="secondary">{kondisi}</BadgeComponent>;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen dark:bg-zinc-950 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 dark:bg-zinc-800 rounded w-1/4 mb-4"></div>
            <div className="h-32 bg-gray-200 dark:bg-zinc-800 rounded mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="h-64 bg-gray-200 dark:bg-zinc-800 rounded"></div>
                <div className="h-64 bg-gray-200 dark:bg-zinc-800 rounded"></div>
              </div>
              <div className="space-y-6">
                <div className="h-32 bg-gray-200 dark:bg-zinc-800 rounded"></div>
                <div className="h-48 bg-gray-200 dark:bg-zinc-800 rounded"></div>
              </div>
            </div>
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
            <AlertCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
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

  return (
    <div className="min-h-screen dark:bg-zinc-950 bg-white">
      {/* Header */}
      <div className="dark:bg-zinc-900 bg-white border-b dark:border-red-900/20 border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link href="/alat" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
                <ArrowLeft className="h-5 w-5" />
                <span className="dark:text-white text-gray-900">Kembali</span>
              </Link>
              <div className="flex items-center gap-2">
                <Package className="h-5 w-5 dark:text-red-400 text-red-600" />
                <div>
                  <h1 className="text-lg font-semibold dark:text-white text-gray-900">Detail Alat</h1>
                  <p className="text-sm dark:text-gray-400 text-gray-500">Informasi lengkap alat peminjaman</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Button
                onClick={handleEdit}
                variant="outline"
                className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
              >
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
              <Button
                onClick={handleDelete}
                variant="outline"
                className="dark:border-red-900/30 border-gray-300 dark:text-red-400 text-red-600 hover:dark:bg-red-900/10 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Hapus
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
              <CardHeader>
                <CardTitle className="dark:text-white text-gray-900">Informasi Dasar</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-20 h-20 bg-gray-200 dark:bg-zinc-800 rounded-lg flex items-center justify-center">
                    <Package className="h-8 w-8 text-gray-400" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold dark:text-white text-gray-900">{alat.nama}</h2>
                    <p className="text-gray-500 dark:text-gray-400 mb-2">{alat.kode}</p>
                    <div className="flex items-center gap-2">
                      {getStatusBadge(alat.status)}
                      {getKondisiBadge(alat.kondisi)}
                    </div>
                  </div>
                </div>

                <Separator className="dark:border-red-900/20 border-gray-200" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Wrench className="h-4 w-4 text-gray-400" />
                      <span className="text-sm font-medium dark:text-gray-300 text-gray-700">Kategori</span>
                    </div>
                    <p className="dark:text-white text-gray-900">{alat.kategori}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge className="h-4 w-4 text-gray-400" />
                      <span className="text-sm font-medium dark:text-gray-300 text-gray-700">Merek</span>
                    </div>
                    <p className="dark:text-white text-gray-900">{alat.merek}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Package className="h-4 w-4 text-gray-400" />
                      <span className="text-sm font-medium dark:text-gray-300 text-gray-700">Model</span>
                    </div>
                    <p className="dark:text-white text-gray-900">{alat.model}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <span className="text-sm font-medium dark:text-gray-300 text-gray-700">Tahun</span>
                    </div>
                    <p className="dark:text-white text-gray-900">{alat.tahun}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      <span className="text-sm font-medium dark:text-gray-300 text-gray-700">Lokasi</span>
                    </div>
                    <p className="dark:text-white text-gray-900">{alat.lokasi}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Package className="h-4 w-4 text-gray-400" />
                      <span className="text-sm font-medium dark:text-gray-300 text-gray-700">Stok</span>
                    </div>
                    <p className="dark:text-white text-gray-900">{alat.stok} unit</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Description */}
            <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
              <CardHeader>
                <CardTitle className="dark:text-white text-gray-900">Deskripsi</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="dark:text-gray-300 text-gray-700 leading-relaxed">
                  {alat.deskripsi}
                </p>
              </CardContent>
            </Card>

            {/* Specifications */}
            <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
              <CardHeader>
                <CardTitle className="dark:text-white text-gray-900">Spesifikasi</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(alat.spesifikasi).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-2 border-b dark:border-red-900/20 border-gray-200 last:border-0">
                      <span className="text-sm font-medium dark:text-gray-300 text-gray-700 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </span>
                      <span className="text-sm dark:text-white text-gray-900">{value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Riwayat Peminjaman */}
            <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
              <CardHeader>
                <CardTitle className="dark:text-white text-gray-900">Riwayat Peminjaman</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {alat.riwayatPeminjaman.map((riwayat) => (
                    <div key={riwayat.id} className="flex items-center justify-between p-3 rounded-lg dark:bg-zinc-800 bg-gray-50">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center">
                          <Package className="h-4 w-4 text-red-600 dark:text-red-400" />
                        </div>
                        <div>
                          <p className="font-medium dark:text-white text-gray-900">{riwayat.peminjam}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{riwayat.tanggal}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        {riwayat.status === 'selesai' ? (
                          <div className="flex items-center gap-1 text-green-600 dark:text-green-400">
                            <CheckCircle className="h-4 w-4" />
                            <span className="text-sm">Selesai</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1 text-yellow-600 dark:text-yellow-400">
                            <Clock className="h-4 w-4" />
                            <span className="text-sm">Dipinjam</span>
                          </div>
                        )}
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {riwayat.kembali ? `Kembali: ${riwayat.kembali}` : 'Belum dikembalikan'}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
              <CardHeader>
                <CardTitle className="dark:text-white text-gray-900">Aksi Cepat</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  onClick={handleEdit}
                  className="w-full bg-red-600 text-white hover:bg-red-700"
                >
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Alat
                </Button>
                <Button
                  onClick={handleDelete}
                  variant="outline"
                  className="w-full dark:border-red-900/30 border-gray-300 dark:text-red-400 text-red-600 hover:dark:bg-red-900/10 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Hapus Alat
                </Button>
                <Link href="/alat">
                  <Button variant="outline" className="w-full dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900">
                    Kembali ke Daftar
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Status Summary */}
            <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
              <CardHeader>
                <CardTitle className="dark:text-white text-gray-900">Status Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm dark:text-gray-300 text-gray-700">Status Saat Ini</span>
                  {getStatusBadge(alat.status)}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm dark:text-gray-300 text-gray-700">Kondisi</span>
                  {getKondisiBadge(alat.kondisi)}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm dark:text-gray-300 text-gray-700">Stok Tersedia</span>
                  <span className="text-sm font-medium dark:text-white text-gray-900">{alat.stok} unit</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm dark:text-gray-300 text-gray-700">Total Dipinjam</span>
                  <span className="text-sm font-medium dark:text-white text-gray-900">
                    {alat.riwayatPeminjaman.filter(r => r.status === 'dipinjam').length} unit
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
