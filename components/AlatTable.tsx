'use client';

import { useState, useMemo } from 'react';
import { Edit, Trash2, Eye, MoreHorizontal, Package, Wrench, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { CustomPagination } from '@/components/CustomPagination';
import { Skeleton } from '@/components/ui/skeleton';

interface AlatTableProps {
  searchValue: string;
  onEdit: (alat: any) => void;
  onDelete: (alat: any) => void;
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
];

export function AlatTable({ searchValue, onEdit, onDelete }: AlatTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const itemsPerPage = 10;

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

  // Pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: string; icon: React.ReactNode }> = {
      tersedia: { variant: 'default', icon: <Package className="h-3 w-3" /> },
      dipinjam: { variant: 'secondary', icon: <Package className="h-3 w-3" /> },
      maintenance: { variant: 'outline', icon: <Wrench className="h-3 w-3" /> },
      rusak: { variant: 'destructive', icon: <AlertCircle className="h-3 w-3" /> },
    };
    
    const config = variants[status] || variants.tersedia;
    
    return (
      <Badge variant={config.variant as any} className="flex items-center gap-1">
        {config.icon}
        <span className="capitalize">{status}</span>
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
          
          <div className="flex items-center gap-2 text-sm dark:text-gray-400 text-gray-600">
            <span>Menampilkan {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredData.length)} dari {filteredData.length}</span>
          </div>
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
                        <div className="font-medium dark:text-white text-gray-900">{alat.nama}</div>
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
                          onClick={() => console.log('View detail', alat)}
                          className="dark:text-white text-gray-900 dark:hover:bg-zinc-800 hover:bg-gray-100"
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          Lihat Detail
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => onEdit(alat)}
                          className="dark:text-white text-gray-900 dark:hover:bg-zinc-800 hover:bg-gray-100"
                        >
                          <Edit className="h-4 w-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuSeparator className="dark:border-red-900/20 border-gray-200" />
                        <DropdownMenuItem 
                          onClick={() => onDelete(alat)}
                          className="dark:text-red-400 text-red-600 dark:hover:bg-red-900/20 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Hapus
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
                      <h3 className="font-medium dark:text-white text-gray-900 truncate">{alat.nama}</h3>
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
                        onClick={() => onEdit(alat)}
                        className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                      >
                        <Edit className="h-3 w-3 mr-1" />
                        Edit
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => onDelete(alat)}
                        className="dark:border-red-900/30 border-gray-300 dark:text-red-400 text-red-600"
                      >
                        <Trash2 className="h-3 w-3 mr-1" />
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
        {totalPages > 1 && (
          <div className="flex justify-center mt-6">
            <CustomPagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        )}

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
    </Card>
  );
}
