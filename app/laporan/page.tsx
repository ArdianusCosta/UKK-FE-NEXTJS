'use client';

import { useState, useEffect } from 'react';
import { Search, Filter, Download, Calendar, TrendingUp, TrendingDown, Package, Users, BarChart3, FileText, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreHorizontal } from 'lucide-react';

// Mock data untuk laporan
const mockLaporanData = [
  {
    id: 1,
    kodeTransaksi: 'TRX-001',
    memberName: 'Ahmad Rizki',
    alatName: 'Bor Listrik Makita',
    tanggalPinjam: '2024-01-15',
    tanggalKembali: '2024-01-20',
    status: 'selesai',
    keterlambatan: 0,
    denda: 0,
    keterangan: 'Tepat waktu',
  },
  {
    id: 2,
    kodeTransaksi: 'TRX-002',
    memberName: 'Siti Nurhaliza',
    alatName: 'Mesin Gerinda Bosch',
    tanggalPinjam: '2024-01-16',
    tanggalKembali: '2024-01-25',
    status: 'terlambat',
    keterlambatan: 2,
    denda: 20000,
    keterangan: 'Terlambat 2 hari',
  },
  {
    id: 3,
    kodeTransaksi: 'TRX-003',
    memberName: 'Budi Santoso',
    alatName: 'Palu Godam',
    tanggalPinjam: '2024-01-17',
    tanggalKembali: null,
    status: 'dipinjam',
    keterlambatan: 0,
    denda: 0,
    keterangan: 'Masih dipinjam',
  },
  {
    id: 4,
    kodeTransaksi: 'TRX-004',
    memberName: 'Dewi Lestari',
    alatName: 'Solder Station',
    tanggalPinjam: '2024-01-18',
    tanggalKembali: '2024-01-22',
    status: 'selesai',
    keterlambatan: 0,
    denda: 0,
    keterangan: 'Tepat waktu',
  },
  {
    id: 5,
    kodeTransaksi: 'TRX-005',
    memberName: 'Eko Prasetyo',
    alatName: 'Heat Gun',
    tanggalPinjam: '2024-01-19',
    tanggalKembali: null,
    status: 'dipinjam',
    keterlambatan: 0,
    denda: 0,
    keterangan: 'Masih dipinjam',
  },
  // Add more mock data
  ...Array.from({ length: 15 }, (_, i) => ({
    id: i + 6,
    kodeTransaksi: `TRX-${String(i + 6).padStart(3, '0')}`,
    memberName: `Member ${i + 6}`,
    alatName: `Alat ${i + 6}`,
    tanggalPinjam: `2024-01-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
    tanggalKembali: Math.random() > 0.5 ? `2024-01-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}` : null,
    status: Math.random() > 0.7 ? 'selesai' : Math.random() > 0.3 ? 'dipinjam' : 'terlambat',
    keterlambatan: Math.floor(Math.random() * 5),
    denda: Math.floor(Math.random() * 50000),
    keterangan: Math.random() > 0.5 ? 'Tepat waktu' : Math.random() > 0.3 ? 'Masih dipinjam' : 'Terlambat',
  })),
];

export default function LaporanPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [statusFilter, setStatusFilter] = useState('semua');
  const [periodeFilter, setPeriodeFilter] = useState('bulan-ini');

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
  const filteredData = mockLaporanData.filter(item => {
    const matchesSearch = 
      item.kodeTransaksi.toLowerCase().includes(searchValue.toLowerCase()) ||
      item.memberName.toLowerCase().includes(searchValue.toLowerCase()) ||
      item.alatName.toLowerCase().includes(searchValue.toLowerCase());
    
    const matchesStatus = statusFilter === 'semua' || item.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Stats calculations
  const totalTransaksi = filteredData.length;
  const transaksiSelesai = filteredData.filter(item => item.status === 'selesai').length;
  const transaksiDipinjam = filteredData.filter(item => item.status === 'dipinjam').length;
  const transaksiTerlambat = filteredData.filter(item => item.status === 'terlambat').length;
  const totalDenda = filteredData.reduce((sum, item) => sum + item.denda, 0);

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: string; icon: React.ReactNode; color: string }> = {
      selesai: { 
        variant: 'default', 
        icon: <CheckCircle className="h-3 w-3" />, 
        color: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' 
      },
      dipinjam: { 
        variant: 'secondary', 
        icon: <Clock className="h-3 w-3" />, 
        color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400' 
      },
      terlambat: { 
        variant: 'destructive', 
        icon: <AlertCircle className="h-3 w-3" />, 
        color: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400' 
      },
    };
    
    const config = variants[status] || variants.selesai;
    
    return (
      <Badge className={config.color}>
        {config.icon}
        <span className="ml-1 capitalize">{status}</span>
      </Badge>
    );
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('id-ID');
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
                <h1 className="text-3xl font-bold dark:text-white text-gray-900">Laporan</h1>
                <p className="dark:text-gray-400 text-gray-600">Laporan transaksi peminjaman alat</p>
              </div>
              
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-4 py-2 dark:bg-zinc-800 bg-gray-100 dark:text-white text-gray-900 rounded-lg hover:dark:bg-zinc-700 hover:bg-gray-200 transition-colors">
                  <Download className="h-4 w-4" />
                  <span className="hidden sm:inline">Export PDF</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-2 dark:bg-zinc-800 bg-gray-100 dark:text-white text-gray-900 rounded-lg hover:dark:bg-zinc-700 hover:bg-gray-200 transition-colors">
                  <FileText className="h-4 w-4" />
                  <span className="hidden sm:inline">Export Excel</span>
                </button>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm dark:text-gray-400 text-gray-600">Total Transaksi</p>
                      <p className="text-2xl font-bold dark:text-white text-gray-900">{totalTransaksi}</p>
                    </div>
                    <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/20">
                      <BarChart3 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm dark:text-gray-400 text-gray-600">Selesai</p>
                      <p className="text-2xl font-bold dark:text-white text-gray-900">{transaksiSelesai}</p>
                    </div>
                    <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/20">
                      <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm dark:text-gray-400 text-gray-600">Dipinjam</p>
                      <p className="text-2xl font-bold dark:text-white text-gray-900">{transaksiDipinjam}</p>
                    </div>
                    <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/20">
                      <Package className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm dark:text-gray-400 text-gray-600">Terlambat</p>
                      <p className="text-2xl font-bold dark:text-white text-gray-900">{transaksiTerlambat}</p>
                    </div>
                    <div className="p-2 rounded-lg bg-red-100 dark:bg-red-900/20">
                      <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm dark:text-gray-400 text-gray-600">Total Denda</p>
                      <p className="text-lg font-bold dark:text-white text-gray-900">{formatCurrency(totalDenda)}</p>
                    </div>
                    <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-900/20">
                      <TrendingUp className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Search and Filter Section */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center gap-2 dark:bg-zinc-900 bg-gray-100 rounded-lg px-4 py-2 dark:border-red-900/20 border-gray-300 border flex-1 max-w-md">
                <Search className="h-4 w-4 dark:text-gray-400 text-gray-500" />
                <input
                  type="text"
                  placeholder="Cari transaksi..."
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
                    <SelectItem value="selesai">Selesai</SelectItem>
                    <SelectItem value="dipinjam">Dipinjam</SelectItem>
                    <SelectItem value="terlambat">Terlambat</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={periodeFilter} onValueChange={setPeriodeFilter}>
                  <SelectTrigger className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900">
                    <SelectValue placeholder="Periode" />
                  </SelectTrigger>
                  <SelectContent className="dark:bg-zinc-900 dark:border-red-900/30 border-gray-200">
                    <SelectItem value="hari-ini">Hari Ini</SelectItem>
                    <SelectItem value="minggu-ini">Minggu Ini</SelectItem>
                    <SelectItem value="bulan-ini">Bulan Ini</SelectItem>
                    <SelectItem value="tahun-ini">Tahun Ini</SelectItem>
                  </SelectContent>
                </Select>

                <button className="flex items-center gap-2 px-4 py-2 dark:bg-zinc-800 bg-gray-100 dark:text-white text-gray-900 rounded-lg hover:dark:bg-zinc-700 hover:bg-gray-200 transition-colors">
                  <Filter className="h-4 w-4" />
                  <span className="hidden sm:inline">Filter</span>
                </button>
              </div>
            </div>

            {/* Laporan Table */}
            <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
              <CardHeader className="pb-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <CardTitle className="dark:text-white text-gray-900">
                    Data Transaksi ({filteredData.length})
                  </CardTitle>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="dark:border-red-900/20 border-gray-200">
                        <TableHead className="dark:text-gray-300 text-gray-700">Kode</TableHead>
                        <TableHead className="dark:text-gray-300 text-gray-700">Member</TableHead>
                        <TableHead className="dark:text-gray-300 text-gray-700">Alat</TableHead>
                        <TableHead className="dark:text-gray-300 text-gray-700">Tgl Pinjam</TableHead>
                        <TableHead className="dark:text-gray-300 text-gray-700">Tgl Kembali</TableHead>
                        <TableHead className="dark:text-gray-300 text-gray-700">Status</TableHead>
                        <TableHead className="dark:text-gray-300 text-gray-700">Terlambat</TableHead>
                        <TableHead className="dark:text-gray-300 text-gray-700">Denda</TableHead>
                        <TableHead className="dark:text-gray-300 text-gray-700">Keterangan</TableHead>
                        <TableHead className="text-right dark:text-gray-300 text-gray-700">Aksi</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredData.map((item) => (
                        <TableRow key={item.id} className="dark:border-red-900/20 border-gray-200 hover:dark:bg-zinc-800/50 hover:bg-gray-50">
                          <TableCell className="font-mono text-sm dark:text-white text-gray-900">{item.kodeTransaksi}</TableCell>
                          <TableCell className="dark:text-gray-300 text-gray-700">{item.memberName}</TableCell>
                          <TableCell className="dark:text-gray-300 text-gray-700">{item.alatName}</TableCell>
                          <TableCell className="dark:text-gray-300 text-gray-700">{formatDate(item.tanggalPinjam)}</TableCell>
                          <TableCell className="dark:text-gray-300 text-gray-700">{formatDate(item.tanggalKembali)}</TableCell>
                          <TableCell>{getStatusBadge(item.status)}</TableCell>
                          <TableCell className="dark:text-gray-300 text-gray-700">
                            {item.keterlambatan > 0 ? (
                              <Badge variant="destructive" className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">
                                {item.keterlambatan} hari
                              </Badge>
                            ) : (
                              <span className="text-sm dark:text-gray-400 text-gray-500">-</span>
                            )}
                          </TableCell>
                          <TableCell className="dark:text-gray-300 text-gray-700 font-medium">
                            {item.denda > 0 ? formatCurrency(item.denda) : '-'}
                          </TableCell>
                          <TableCell className="dark:text-gray-300 text-gray-700 text-sm">{item.keterangan}</TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm" className="dark:hover:bg-zinc-800 hover:bg-gray-100">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="dark:bg-zinc-900 dark:border-red-900/30 border-gray-200">
                                <DropdownMenuItem className="dark:text-white text-gray-900 dark:hover:bg-zinc-800 hover:bg-gray-100">
                                  <FileText className="h-4 w-4 mr-2" />
                                  Detail
                                </DropdownMenuItem>
                                <DropdownMenuItem className="dark:text-white text-gray-900 dark:hover:bg-zinc-800 hover:bg-gray-100">
                                  <Download className="h-4 w-4 mr-2" />
                                  Cetak
                                </DropdownMenuItem>
                                <DropdownMenuSeparator className="dark:border-red-900/20 border-gray-200" />
                                <DropdownMenuItem className="dark:text-white text-gray-900 dark:hover:bg-zinc-800 hover:bg-gray-100">
                                  Kirim Email
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {/* Empty State */}
                {filteredData.length === 0 && (
                  <div className="text-center py-12">
                    <FileText className="h-12 w-12 dark:text-gray-500 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium dark:text-white text-gray-900 mb-2">Tidak ada data laporan</h3>
                    <p className="dark:text-gray-400 text-gray-600">
                      {searchValue ? 'Tidak ada transaksi yang cocok dengan pencarian Anda.' : 'Belum ada data transaksi yang tersedia.'}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
