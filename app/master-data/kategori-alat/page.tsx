'use client';

import { useState, useEffect } from 'react';
import { Plus, Search, Filter, Download, Tag, Edit, Trash2, MoreHorizontal } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { CustomPagination } from '@/components/CustomPagination';
import { usePagination } from '@/hooks/use-pagination';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { KategoriAlatFormDialog } from '@/components/KategoriAlatFormDialog';
import { DeleteConfirmDialog } from '@/components/DeleteConfirmDialog';
import { TableSkeleton, CardSkeleton, LoadingSpinner } from '@/components/ui/table-skeleton';
import { apiService } from '@/app/service/api.service';
import { toast } from 'sonner';

export default function KategoriAlatPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [editingKategori, setEditingKategori] = useState(null);
  const [deletingKategori, setDeletingKategori] = useState(null);

  const queryClient = useQueryClient();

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

  // Fetch kategori alat data
  const { data: kategoriData = [], isLoading, error, refetch } = useQuery({
    queryKey: ['kategoriAlat'],
    queryFn: async () => {
      try {
        const response = await apiService.getMDKategoriAlat();
        console.log('API Response:', response); // Debug log
        // Handle response structure: {status: "success", data: [...]}
        const data = response?.data?.data || response?.data || response || [];
        return Array.isArray(data) ? data : [];
      } catch (error) {
        console.error('API Error:', error);
        throw error;
      }
    },
    gcTime: 0, // Disable garbage collection
  });

  // Create mutation
  const createMutation = useMutation({
    mutationFn: (data: { nama_kategori_alat: string; status: string }) => {
      return apiService.createKategoriAlat(data);
    },
    onSuccess: (response) => {
      console.log('Create Response:', response); // Debug log
      refetch(); // Refetch data immediately
      const message = response?.data?.message || response?.message || 'Kategori alat berhasil ditambahkan';
      toast.success(message);
      handleFormClose();
    },
    onError: (error: any) => {
      console.error('Create Error:', error); // Debug log
      const message = error?.response?.data?.message || error?.message || 'Gagal menambahkan kategori alat';
      toast.error(message);
    },
  });

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: { nama_kategori_alat: string; status: string } }) => {
      return apiService.updateKategoriAlat(id, data);
    },
    onSuccess: (response) => {
      console.log('Update Response:', response); // Debug log
      refetch(); // Refetch data immediately
      const message = response?.data?.message || response?.message || 'Kategori alat berhasil diupdate';
      toast.success(message);
      handleFormClose();
    },
    onError: (error: any) => {
      console.error('Update Error:', error); // Debug log
      const message = error?.response?.data?.message || error?.message || 'Gagal mengupdate kategori alat';
      toast.error(message);
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: (id: number) => {
      return apiService.deleteKategoriAlat(id);
    },
    onSuccess: (response) => {
      console.log('Delete Response:', response); // Debug log
      refetch(); // Refetch data immediately
      const message = response?.data?.message || response?.message || 'Kategori alat berhasil dihapus';
      toast.success(message);
      handleDeleteClose();
    },
    onError: (error: any) => {
      console.error('Delete Error:', error); // Debug log
      const message = error?.response?.data?.message || error?.message || 'Gagal menghapus kategori alat';
      toast.error(message);
    },
  });

  const handleAddKategori = () => {
    setEditingKategori(null);
    setIsFormOpen(true);
  };

  const handleEditKategori = (kategori: any) => {
    setEditingKategori(kategori);
    // Pre-fill form with existing data
    setIsFormOpen(true);
  };

  const handleDeleteKategori = (kategori: any) => {
    setDeletingKategori(kategori);
    setIsDeleteOpen(true);
  };

  const handleFormSubmit = (data: { nama_kategori_alat: string; status: string }) => {
    if (editingKategori) {
      // Update existing kategori
      updateMutation.mutate({ id: editingKategori.id, data });
    } else {
      // Create new kategori
      createMutation.mutate(data);
    }
  };

  const handleDeleteConfirm = () => {
    if (deletingKategori) {
      deleteMutation.mutate(deletingKategori.id);
    }
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setEditingKategori(null);
  };

  const handleDeleteClose = () => {
    setIsDeleteOpen(false);
    setDeletingKategori(null);
  };

  // Filter data based on search
  const filteredData = (kategoriData || []).filter((kategori: any) => 
    kategori?.nama_kategori_alat?.toLowerCase().includes(searchValue.toLowerCase())
  );

  // Use pagination hook
  const {
    currentPage,
    totalPages,
    paginatedData,
    startIndex,
    endIndex,
    setCurrentPage,
  } = usePagination({
    data: filteredData || [],
    itemsPerPage: 8,
  });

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
                <h1 className="text-3xl font-bold dark:text-white text-gray-900">Kategori Alat</h1>
                <p className="dark:text-gray-400 text-gray-600">Kelola data kategori alat yang tersedia dalam sistem</p>
              </div>
              
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-4 py-2 dark:bg-zinc-800 bg-gray-100 dark:text-white text-gray-900 rounded-lg hover:dark:bg-zinc-700 hover:bg-gray-200 transition-colors">
                  <Download className="h-4 w-4" />
                  <span className="hidden sm:inline">Export</span>
                </button>
                <button 
                  onClick={handleAddKategori}
                  className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors shadow-[0_0_15px_rgba(220,38,38,0.3)]"
                >
                  <Plus className="h-4 w-4" />
                  <span>Tambah Kategori</span>
                </button>
              </div>
            </div>

            {/* Search and Filter Section */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center gap-2 dark:bg-zinc-900 bg-gray-100 rounded-lg px-4 py-2 dark:border-red-900/20 border-gray-300 border flex-1 max-w-md">
                <Search className="h-4 w-4 dark:text-gray-400 text-gray-500" />
                <input
                  type="text"
                  placeholder="Cari kategori alat..."
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  className="bg-transparent outline-none text-sm dark:text-white text-gray-900 dark:placeholder-gray-500 placeholder-gray-400 w-full"
                />
              </div>
              
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 px-4 py-2 dark:bg-zinc-800 bg-gray-100 dark:text-white text-gray-900 rounded-lg hover:dark:bg-zinc-700 hover:bg-gray-200 transition-colors">
                  <Filter className="h-4 w-4" />
                  <span className="hidden sm:inline">Filter</span>
                </button>
              </div>
            </div>

            {/* Kategori Alat Table Section */}
            <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
              <CardHeader className="pb-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <CardTitle className="dark:text-white text-gray-900">
                    Daftar Kategori Alat ({filteredData.length})
                  </CardTitle>
                  
                  <div className="flex items-center gap-2 text-sm dark:text-gray-400 text-gray-600">
                    <span>Menampilkan {startIndex + 1}-{endIndex} dari {filteredData.length}</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                {isLoading ? (
      <>
        {/* Table Skeleton for desktop */}
        <div className="hidden md:block">
          <TableSkeleton 
            rows={8} 
            columns={5} 
            showHeader={true} 
          />
        </div>
        
        {/* Card Skeleton for mobile */}
        <div className="md:hidden">
          <CardSkeleton 
            count={8} 
            showHeader={true} 
          />
        </div>
      </>
    ) : error ? (
                  <div className="text-center py-8">
                    <p className="text-red-600 dark:text-red-400">Gagal memuat data kategori alat</p>
                  </div>
                ) : (
                  <>
                    {/* Table for larger screens */}
                    <div className="hidden md:block">
                      <Table>
                        <TableHeader>
                          <TableRow className="dark:border-red-900/20 border-gray-200">
                            <TableHead className="dark:text-gray-300 text-gray-700">ID</TableHead>
                            <TableHead className="dark:text-gray-300 text-gray-700 w-16">No</TableHead>
                            <TableHead className="dark:text-gray-300 text-gray-700">Nama Kategori</TableHead>
                            <TableHead className="dark:text-gray-300 text-gray-700">Status</TableHead>
                            <TableHead className="text-right dark:text-gray-300 text-gray-700">Aksi</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {paginatedData.map((kategori: any, index: number) => (
                            <TableRow key={kategori.id} className="dark:border-red-900/20 border-gray-200 hover:dark:bg-zinc-800/50 hover:bg-gray-50">
                              <TableCell className="dark:text-gray-300 text-gray-700 font-mono">
                                #{kategori.id}
                              </TableCell>
                              <TableCell className="dark:text-gray-300 text-gray-700 font-mono">
                                {startIndex + index + 1}
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-lg dark:bg-red-900/20 bg-red-100 flex items-center justify-center">
                                    <Tag className="h-5 w-5 text-red-600 dark:text-red-400" />
                                  </div>
                                  <div>
                                    <div className="font-medium dark:text-white text-gray-900">{kategori.nama_kategori_alat}</div>
                                  </div>
                                </div>
                              </TableCell>
                              <TableCell>
                                <Badge variant="default" className={`${
                                  kategori.status === 'active' 
                                    ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                                    : 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
                                }`}>
                                  {kategori.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-right">
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="sm" className="dark:hover:bg-zinc-800 hover:bg-gray-100">
                                      <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end" className="dark:bg-zinc-900 dark:border-red-900/30 border-gray-200">
                                    <DropdownMenuItem 
                                      onClick={() => handleEditKategori(kategori)}
                                      className="dark:text-white text-gray-900 dark:hover:bg-zinc-800 hover:bg-gray-100"
                                    >
                                      <Edit className="h-4 w-4 mr-2" />
                                      Edit
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator className="dark:border-red-900/20 border-gray-200" />
                                    <DropdownMenuItem 
                                      onClick={() => handleDeleteKategori(kategori)}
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
                    <div className="md:hidden space-y-3">
                      {paginatedData.map((kategori: any, index: number) => (
                        <Card key={kategori.id} className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-200">
                          <CardContent className="p-3">
                            <div className="space-y-3">
                              {/* Header with icon and status */}
                              <div className="flex items-start justify-between gap-3">
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-lg dark:bg-red-900/20 bg-red-100 flex items-center justify-center flex-shrink-0">
                                    <Tag className="h-5 w-5 text-red-600 dark:text-red-400" />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                      <span className="text-xs font-mono dark:text-gray-400 text-gray-500">No. {startIndex + index + 1}</span>
                                      <span className="text-xs font-mono dark:text-gray-400 text-gray-500">#{kategori.id}</span>
                                    </div>
                                    <h3 className="font-medium dark:text-white text-gray-900 text-sm leading-tight">
                                      {kategori.nama_kategori_alat}
                                    </h3>
                                  </div>
                                </div>
                                <Badge variant="default" className={`${
                                  kategori.status === 'active' 
                                    ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                                    : 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
                                } text-xs px-2 py-1`}>
                                  {kategori.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
                                </Badge>
                              </div>

                              {/* Action buttons */}
                              <div className="flex items-center gap-2 pt-1">
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  onClick={() => handleEditKategori(kategori)}
                                  className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900 hover:dark:bg-zinc-800 hover:bg-gray-100 flex-1"
                                >
                                  <Edit className="h-3 w-3 mr-1" />
                                  Edit
                                </Button>
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  onClick={() => handleDeleteKategori(kategori)}
                                  className="dark:border-red-900/30 border-gray-300 dark:text-red-400 text-red-600 hover:dark:bg-red-900/20 hover:bg-red-50 flex-1"
                                >
                                  <Trash2 className="h-3 w-3 mr-1" />
                                  Hapus
                                </Button>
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
                    {filteredData.length === 0 && !isLoading && (
                      <div className="text-center py-12">
                        <Tag className="h-12 w-12 dark:text-gray-500 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-medium dark:text-white text-gray-900 mb-2">Tidak ada data kategori alat</h3>
                        <p className="dark:text-gray-400 text-gray-600">
                          {searchValue ? 'Tidak ada kategori alat yang cocok dengan pencarian Anda.' : 'Belum ada data kategori alat yang tersedia.'}
                        </p>
                      </div>
                    )}
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>

      {/* Form Dialog */}
      <KategoriAlatFormDialog 
        isOpen={isFormOpen}
        onClose={handleFormClose}
        editingKategori={editingKategori}
        onSubmit={handleFormSubmit}
        isLoading={createMutation.isPending || updateMutation.isPending}
      />

      {/* Delete Confirmation Dialog */}
      <DeleteConfirmDialog 
        isOpen={isDeleteOpen}
        onClose={handleDeleteClose}
        item={deletingKategori}
        itemType="kategori alat"
        onConfirm={handleDeleteConfirm}
        isLoading={deleteMutation.isPending}
      />
    </div>
  );
}
