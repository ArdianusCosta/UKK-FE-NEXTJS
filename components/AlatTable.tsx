'use client';

import { useState, useMemo } from 'react';
import { Edit, Trash2, Eye, MoreHorizontal, Package, Wrench, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { usePagination } from '@/hooks/use-pagination';
import { DeleteModal } from '@/components/DeleteModal';
import { CustomPagination } from '@/components/CustomPagination';
import { Skeleton } from '@/components/ui/skeleton';

interface AlatTableProps {
  searchValue: string;
}

// Mock data for demonstration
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
  },
  {
    id: 3,
    kode: 'TL-003',
    nama: 'Palu Godam',
    kategori: 'Mekanik',
    merek: 'Stanley',
    model: 'FMHT56004',
    tahun: '2021',
    kondisi: 'Cukup Baik',
    lokasi: 'Gudang B, Rak 3',
    stok: 8,
    status: 'tersedia',
    gambar: '/api/placeholder/100/100',
  },
  {
    id: 4,
    kode: 'TL-004',
    nama: 'Solder Station',
    kategori: 'Elektronik',
    merek: 'Hakko',
    model: 'FX-888D',
    tahun: '2023',
    kondisi: 'Baik',
    lokasi: 'Gudang C, Rak 1',
    stok: 2,
    status: 'maintenance',
    gambar: '/api/placeholder/100/100',
  },
  {
    id: 5,
    kode: 'TL-005',
    nama: 'Tang Potong',
    kategori: 'Mekanik',
    merek: 'Krisbow',
    model: 'KW0102896',
    tahun: '2022',
    kondisi: 'Rusak Ringan',
    lokasi: 'Gudang B, Rak 4',
    stok: 6,
    status: 'tersedia',
    gambar: '/api/placeholder/100/100',
  },
  {
    id: 6,
    kode: 'TL-006',
    nama: 'Drill Battery Ryobi',
    kategori: 'Elektronik',
    merek: 'Ryobi',
    model: 'RID18L-0',
    tahun: '2023',
    kondisi: 'Baik',
    lokasi: 'Gudang A, Rak 3',
    stok: 4,
    status: 'tersedia',
    gambar: '/api/placeholder/100/100',
  },
  {
    id: 7,
    kode: 'TL-007',
    nama: 'Kunci Inggris Set',
    kategori: 'Mekanik',
    merek: 'Tekiro',
    model: 'TKR-120',
    tahun: '2021',
    kondisi: 'Baik',
    lokasi: 'Gudang B, Rak 1',
    stok: 10,
    status: 'tersedia',
    gambar: '/api/placeholder/100/100',
  },
  {
    id: 8,
    kode: 'TL-008',
    nama: 'Multimeter Digital',
    kategori: 'Elektronik',
    merek: 'Fluke',
    model: '117',
    tahun: '2022',
    kondisi: 'Baik',
    lokasi: 'Gudang C, Rak 2',
    stok: 3,
    status: 'dipinjam',
    gambar: '/api/placeholder/100/100',
  },
  {
    id: 9,
    kode: 'TL-009',
    nama: 'Gergaji Circular',
    kategori: 'Mekanik',
    merek: 'Makita',
    model: '5007MG',
    tahun: '2023',
    kondisi: 'Baik',
    lokasi: 'Gudang A, Rak 4',
    stok: 2,
    status: 'tersedia',
    gambar: '/api/placeholder/100/100',
  },
  {
    id: 10,
    kode: 'TL-010',
    nama: 'Heat Gun',
    kategori: 'Elektronik',
    merek: 'Bosch',
    model: 'GHG 660 DCE',
    tahun: '2022',
    kondisi: 'Cukup Baik',
    lokasi: 'Gudang C, Rak 3',
    stok: 1,
    status: 'maintenance',
    gambar: '/api/placeholder/100/100',
  },
  {
    id: 11,
    kode: 'TL-011',
    nama: 'Obeng Set Phillips',
    kategori: 'Mekanik',
    merek: 'Stanley',
    model: 'FMHT66021',
    tahun: '2021',
    kondisi: 'Baik',
    lokasi: 'Gudang B, Rak 2',
    stok: 15,
    status: 'tersedia',
    gambar: '/api/placeholder/100/100',
  },
  {
    id: 12,
    kode: 'TL-012',
    nama: 'Laser Meter',
    kategori: 'Elektronik',
    merek: 'Bosch',
    model: 'GLM 40',
    tahun: '2023',
    kondisi: 'Baik',
    lokasi: 'Gudang C, Rak 4',
    stok: 2,
    status: 'dipinjam',
    gambar: '/api/placeholder/100/100',
  },
  {
    id: 13,
    kode: 'TL-013',
    nama: 'Air Compressor',
    kategori: 'Mekanik',
    merek: 'Krisbow',
    model: 'KW2100889',
    tahun: '2022',
    kondisi: 'Baik',
    lokasi: 'Gudang D, Rak 1',
    stok: 1,
    status: 'tersedia',
    gambar: '/api/placeholder/100/100',
  },
  {
    id: 14,
    kode: 'TL-014',
    nama: 'Oscilloscope',
    kategori: 'Elektronik',
    merek: 'Rigol',
    model: 'DS1054Z',
    tahun: '2023',
    kondisi: 'Baik',
    lokasi: 'Gudang C, Rak 5',
    stok: 1,
    status: 'maintenance',
    gambar: '/api/placeholder/100/100',
  },
  {
    id: 15,
    kode: 'TL-015',
    nama: 'Impact Wrench',
    kategori: 'Elektronik',
    merek: 'DeWalt',
    model: 'DCF899P2',
    tahun: '2022',
    kondisi: 'Baik',
    lokasi: 'Gudang A, Rak 5',
    stok: 3,
    status: 'tersedia',
    gambar: '/api/placeholder/100/100',
  },
  {
    id: 16,
    kode: 'TL-016',
    nama: 'Router Wood',
    kategori: 'Mekanik',
    merek: 'Makita',
    model: 'RP2301FCX',
    tahun: '2023',
    kondisi: 'Baik',
    lokasi: 'Gudang D, Rak 2',
    stok: 2,
    status: 'tersedia',
    gambar: '/api/placeholder/100/100',
  },
  {
    id: 17,
    kode: 'TL-017',
    nama: 'Power Supply',
    kategori: 'Elektronik',
    merek: 'Tektronix',
    model: 'PS503',
    tahun: '2021',
    kondisi: 'Cukup Baik',
    lokasi: 'Gudang C, Rak 6',
    stok: 2,
    status: 'dipinjam',
    gambar: '/api/placeholder/100/100',
  },
  {
    id: 18,
    kode: 'TL-018',
    nama: 'Jigsaw',
    kategori: 'Mekanik',
    merek: 'Bosch',
    model: 'GST 85 PBE',
    tahun: '2022',
    kondisi: 'Baik',
    lokasi: 'Gudang D, Rak 3',
    stok: 3,
    status: 'tersedia',
    gambar: '/api/placeholder/100/100',
  },
  {
    id: 19,
    kode: 'TL-019',
    nama: 'Function Generator',
    kategori: 'Elektronik',
    merek: 'Rigol',
    model: 'DG1022Z',
    tahun: '2023',
    kondisi: 'Baik',
    lokasi: 'Gudang C, Rak 7',
    stok: 1,
    status: 'maintenance',
    gambar: '/api/placeholder/100/100',
  },
  {
    id: 20,
    kode: 'TL-020',
    nama: 'Planer Wood',
    kategori: 'Mekanik',
    merek: 'Makita',
    model: 'KP0800XK',
    tahun: '2022',
    kondisi: 'Baik',
    lokasi: 'Gudang D, Rak 4',
    stok: 2,
    status: 'tersedia',
    gambar: '/api/placeholder/100/100',
  },
  {
    id: 21,
    kode: 'TL-021',
    nama: 'Spectrum Analyzer',
    kategori: 'Elektronik',
    merek: 'Keysight',
    model: 'N9020B',
    tahun: '2023',
    kondisi: 'Baik',
    lokasi: 'Gudang C, Rak 8',
    stok: 1,
    status: 'rusak',
    gambar: '/api/placeholder/100/100',
  },
  {
    id: 22,
    kode: 'TL-022',
    nama: 'Bench Drill',
    kategori: 'Mekanik',
    merek: 'Krisbow',
    model: 'KW2100890',
    tahun: '2021',
    kondisi: 'Rusak Ringan',
    lokasi: 'Gudang D, Rak 5',
    stok: 1,
    status: 'maintenance',
    gambar: '/api/placeholder/100/100',
  },
  {
    id: 23,
    kode: 'TL-023',
    nama: 'Logic Analyzer',
    kategori: 'Elektronik',
    merek: 'Saleae',
    model: 'Logic 8',
    tahun: '2023',
    kondisi: 'Baik',
    lokasi: 'Gudang C, Rak 9',
    stok: 2,
    status: 'tersedia',
    gambar: '/api/placeholder/100/100',
  },
  {
    id: 24,
    kode: 'TL-024',
    nama: 'Table Saw',
    kategori: 'Mekanik',
    merek: 'DeWalt',
    model: 'DWE7485',
    tahun: '2022',
    kondisi: 'Baik',
    lokasi: 'Gudang D, Rak 6',
    stok: 1,
    status: 'tersedia',
    gambar: '/api/placeholder/100/100',
  },
  {
    id: 25,
    kode: 'TL-025',
    nama: 'Signal Generator',
    kategori: 'Elektronik',
    merek: 'Rigol',
    model: 'DG4062',
    tahun: '2023',
    kondisi: 'Baik',
    lokasi: 'Gudang C, Rak 10',
    stok: 1,
    status: 'dipinjam',
    gambar: '/api/placeholder/100/100',
  },
];

export default function AlatTable({ searchValue }: AlatTableProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedAlat, setSelectedAlat] = useState<any>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = (alat: any) => {
    setSelectedAlat(alat);
    setDeleteModalOpen(true);
  };

  const handleEdit = (alat: any) => {
    setSelectedAlat(alat);
    setEditModalOpen(true);
  };

  const confirmDelete = async () => {
    setIsDeleting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Deleting alat:', selectedAlat);
      // Close modal after successful deletion
      setDeleteModalOpen(false);
      setSelectedAlat(null);
    } catch (error) {
      console.error('Error deleting alat:', error);
    } finally {
      setIsDeleting(false);
    }
  };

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

  // Filter data based on search
  const filteredData = useMemo(() => {
    if (!searchValue) return mockAlatData;
    
    const searchTerm = searchValue.toLowerCase();
    return mockAlatData.filter(alat => 
      alat.nama.toLowerCase().includes(searchTerm) ||
      alat.kode.toLowerCase().includes(searchTerm) ||
      alat.kategori.toLowerCase().includes(searchTerm) ||
      alat.merek.toLowerCase().includes(searchTerm) ||
      alat.lokasi.toLowerCase().includes(searchTerm)
    );
  }, [searchValue]);

  // Use pagination hook
  const {
    currentPage,
    totalPages,
    paginatedData,
    startIndex,
    endIndex,
    setCurrentPage,
  } = usePagination({
    data: filteredData,
    itemsPerPage: 10,
  });

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: string; icon?: React.ReactNode }> = {
      tersedia: { variant: 'default' },
      dipinjam: { variant: 'secondary' },
      maintenance: { variant: 'outline' },
      rusak: { variant: 'destructive' },
    };
    
    const config = variants[status] || { variant: 'secondary' };
    
    return (
      <Badge variant={config.variant as any} className="dark:border-red-900/30 border-gray-300">
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const getKondisiBadge = (kondisi: string) => {
    const colors: Record<string, string> = {
      'Baik': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'Cukup Baik': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      'Rusak Ringan': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      'Rusak Berat': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    };
    
    return (
      <Badge className={colors[kondisi] || colors['Baik']}>
        {kondisi}
      </Badge>
    );
  };

  if (isLoading) {
    return (
      <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
        <CardHeader>
          <Skeleton className="h-8 w-48" />
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <CardTitle className="dark:text-white text-gray-900">
            Daftar Alat ({filteredData.length})
          </CardTitle>
        </div>
      </CardHeader>
      
      <CardContent>
        {/* Table for larger screens */}
        <div className="hidden md:block">
          <Table>
            <TableHeader>
              <TableRow className="dark:border-red-900/20 border-gray-200">
                <TableHead className="dark:text-gray-300 text-gray-700">Kode</TableHead>
                <TableHead className="dark:text-gray-300 text-gray-700">Nama Alat</TableHead>
                <TableHead className="dark:text-gray-300 text-gray-700">Kategori</TableHead>
                <TableHead className="dark:text-gray-300 text-gray-700">Stok</TableHead>
                <TableHead className="dark:text-gray-300 text-gray-700">Kondisi</TableHead>
                <TableHead className="dark:text-gray-300 text-gray-700">Status</TableHead>
                <TableHead className="dark:text-gray-300 text-gray-700">Lokasi</TableHead>
                <TableHead className="text-right dark:text-gray-300 text-gray-700">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedData.map((alat) => (
                <TableRow key={alat.id} className="dark:border-red-900/20 border-gray-200 hover:dark:bg-zinc-800/50 hover:bg-gray-50">
                  <TableCell className="font-mono text-sm dark:text-white text-gray-900">{alat.kode}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg overflow-hidden dark:bg-zinc-800 bg-gray-100">
                        <img 
                          src={alat.gambar} 
                          alt={alat.nama}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <Badge variant="outline" className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900 mb-1">
                          {alat.nama}
                        </Badge>
                        <div className="text-sm dark:text-gray-400 text-gray-500">{alat.merek} {alat.model}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="dark:text-gray-300 text-gray-700">{alat.kategori}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className="font-medium dark:text-white text-gray-900">{alat.stok}</span>
                      <span className="text-sm dark:text-gray-400 text-gray-500">unit</span>
                    </div>
                  </TableCell>
                  <TableCell>{getKondisiBadge(alat.kondisi)}</TableCell>
                  <TableCell>{getStatusBadge(alat.status)}</TableCell>
                  <TableCell className="dark:text-gray-300 text-gray-700 text-sm">{alat.lokasi}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="dark:hover:bg-zinc-800 hover:bg-gray-100">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="dark:bg-zinc-900 dark:border-red-900/30 border-gray-200">
                        <DropdownMenuItem 
                          className="dark:text-white text-gray-900 dark:hover:bg-zinc-800 hover:bg-gray-100"
                        >
                          <Link href={`/alat/${alat.id}`} className="flex items-center gap-2 w-full">
                            <Eye className="h-4 w-4" />
                            Lihat Detail
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => handleEdit(alat)}
                          className="dark:text-white text-gray-900 dark:hover:bg-zinc-800 hover:bg-gray-100"
                        >
                          <Edit className="h-4 w-4" />
                          <span>Edit</span>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator className="dark:border-red-900/20 border-gray-200" />
                        <DropdownMenuItem 
                          onClick={() => handleDelete(alat)}
                          className="dark:text-red-400 text-red-600 dark:hover:bg-red-900/20 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                          <span>Hapus</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Cards for mobile */}
        <div className="md:hidden space-y-4">
          {paginatedData.map((alat) => (
            <Card key={alat.id} className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-200">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-lg overflow-hidden dark:bg-zinc-700 bg-gray-100 flex-shrink-0">
                    <img 
                      src={alat.gambar} 
                      alt={alat.nama}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <Badge variant="outline" className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900">
                        {alat.nama}
                      </Badge>
                      {getStatusBadge(alat.status)}
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex items-center gap-2">
                        <span className="font-mono dark:text-gray-400 text-gray-500">{alat.kode}</span>
                        <span className="dark:text-gray-400 text-gray-500">•</span>
                        <span className="dark:text-gray-300 text-gray-700">{alat.kategori}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="dark:text-gray-300 text-gray-700">Stok: {alat.stok} unit</span>
                        <span className="dark:text-gray-400 text-gray-500">•</span>
                        {getKondisiBadge(alat.kondisi)}
                      </div>
                      <div className="dark:text-gray-400 text-gray-500 text-xs">{alat.lokasi}</div>
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900 hover:dark:bg-zinc-800 hover:bg-gray-100"
                        onClick={() => handleEdit(alat)}
                      >
                        <Edit className="h-3 w-3" />
                        Edit
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="dark:border-red-900/30 border-gray-300 dark:text-red-400 text-red-600 hover:dark:bg-red-900/20 hover:bg-red-50"
                        onClick={() => handleDelete(alat)}
                      >
                        <Trash2 className="h-3 w-3" />
                        Hapus
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-6 pt-4 border-t dark:border-red-900/20 border-gray-200">
          <CustomPagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            showInfo={true}
            totalItems={filteredData.length}
            startIndex={startIndex}
            endIndex={endIndex}
          />
        </div>

        {/* Empty State */}
        {filteredData.length === 0 && (
          <div className="text-center py-12">
            <Package className="h-12 w-12 dark:text-gray-500 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium dark:text-white text-gray-900 mb-2">Tidak ada data alat</h3>
            <p className="dark:text-gray-400 text-gray-600">
              {searchValue ? 'Tidak ada alat yang cocok dengan pencarian Anda.' : 'Belum ada data alat yang tersedia.'}
            </p>
          </div>
        )}
      </CardContent>
    
    {/* Delete Modal */}
    <DeleteModal
      isOpen={deleteModalOpen}
      onClose={() => setDeleteModalOpen(false)}
      onConfirm={confirmDelete}
      title="Hapus Alat"
      description="Menghapus alat ini akan menghapus semua data terkait termasuk riwayat peminjaman, pengembalian, dan semua data maintenance. Alat yang sedang dipinjam tidak dapat dihapus."
      itemName={selectedAlat?.nama || ''}
      details={selectedAlat ? [
        { label: 'Kode Alat', value: selectedAlat.kode },
        { label: 'Nama Alat', value: selectedAlat.nama },
        { label: 'Kategori', value: selectedAlat.kategori },
        { label: 'Merek', value: selectedAlat.merek },
        { label: 'Kondisi', value: selectedAlat.kondisi },
        { label: 'Lokasi', value: selectedAlat.lokasi },
        { label: 'Status', value: selectedAlat.status === 'tersedia' ? 'Tersedia' : selectedAlat.status === 'dipinjam' ? 'Dipinjam' : selectedAlat.status === 'maintenance' ? 'Maintenance' : 'Rusak' },
      ] : []}
      affectedItems={selectedAlat ? [
        { label: 'Riwayat Peminjaman', value: 'Akan dihapus semua data peminjaman' },
        { label: 'Data Maintenance', value: 'Akan dihapus semua data maintenance' },
      ] : []}
      isDeleting={isDeleting}
    />
    </Card>
  );
}
