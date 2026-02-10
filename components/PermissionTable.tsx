'use client';

import { useState, useMemo } from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown, Search, Download, Plus, Eye, Edit, Trash2, MoreVertical, Key, Folder, MoreHorizontal } from 'lucide-react';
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

interface PermissionTableProps {
  searchValue: string;
}

// Mock data for demonstration
const mockPermissionData = [
  {
    id: 1,
    name: 'create',
    displayName: 'Create',
    description: 'Membuat data baru',
    module: 'General',
    category: 'CRUD',
    status: 'active',
    roles: ['Super Admin', 'Admin'],
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
  },
  {
    id: 2,
    name: 'read',
    displayName: 'Read',
    description: 'Melihat data',
    module: 'General',
    category: 'CRUD',
    status: 'active',
    roles: ['Super Admin', 'Admin', 'Operator', 'Member', 'Viewer', 'Maintenance'],
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
  },
  {
    id: 3,
    name: 'update',
    displayName: 'Update',
    description: 'Mengubah data yang ada',
    module: 'General',
    category: 'CRUD',
    status: 'active',
    roles: ['Super Admin', 'Admin'],
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
  },
  {
    id: 4,
    name: 'delete',
    displayName: 'Delete',
    description: 'Menghapus data',
    module: 'General',
    category: 'CRUD',
    status: 'active',
    roles: ['Super Admin'],
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
  },
  {
    id: 5,
    name: 'manage_users',
    displayName: 'Manage Users',
    description: 'Mengelola data pengguna',
    module: 'User Management',
    category: 'Management',
    status: 'active',
    roles: ['Super Admin'],
    createdAt: '2024-01-16',
    updatedAt: '2024-01-16',
  },
  {
    id: 6,
    name: 'manage_roles',
    displayName: 'Manage Roles',
    description: 'Mengelola role dan hak akses',
    module: 'User Management',
    category: 'Management',
    status: 'active',
    roles: ['Super Admin'],
    createdAt: '2024-01-16',
    updatedAt: '2024-01-16',
  },
  {
    id: 7,
    name: 'manage_permissions',
    displayName: 'Manage Permissions',
    description: 'Mengelola permission sistem',
    module: 'User Management',
    category: 'Management',
    status: 'active',
    roles: ['Super Admin'],
    createdAt: '2024-01-16',
    updatedAt: '2024-01-16',
  },
  {
    id: 8,
    name: 'manage_alat',
    displayName: 'Manage Alat',
    description: 'Mengelola data alat',
    module: 'Inventory',
    category: 'Management',
    status: 'active',
    roles: ['Super Admin', 'Admin'],
    createdAt: '2024-01-17',
    updatedAt: '2024-01-17',
  },
  {
    id: 9,
    name: 'create_peminjaman',
    displayName: 'Create Peminjaman',
    description: 'Membuat transaksi peminjaman',
    module: 'Peminjaman',
    category: 'Transaction',
    status: 'active',
    roles: ['Admin', 'Operator', 'Member'],
    createdAt: '2024-01-17',
    updatedAt: '2024-01-17',
  },
  {
    id: 10,
    name: 'create_pengembalian',
    displayName: 'Create Pengembalian',
    description: 'Membuat transaksi pengembalian',
    module: 'Peminjaman',
    category: 'Transaction',
    status: 'active',
    roles: ['Admin', 'Operator'],
    createdAt: '2024-01-17',
    updatedAt: '2024-01-17',
  },
  {
    id: 11,
    name: 'view_laporan',
    displayName: 'View Laporan',
    description: 'Melihat laporan sistem',
    module: 'Reporting',
    category: 'Reporting',
    status: 'active',
    roles: ['Super Admin', 'Admin', 'Operator', 'Viewer'],
    createdAt: '2024-01-18',
    updatedAt: '2024-01-18',
  },
  {
    id: 12,
    name: 'update_alat_status',
    displayName: 'Update Alat Status',
    description: 'Mengubah status alat (maintenance, rusak)',
    module: 'Inventory',
    category: 'Management',
    status: 'active',
    roles: ['Admin', 'Maintenance'],
    createdAt: '2024-01-19',
    updatedAt: '2024-01-19',
  },
  {
    id: 13,
    name: 'create_maintenance',
    displayName: 'Create Maintenance',
    description: 'Membuat jadwal maintenance',
    module: 'Maintenance',
    category: 'Management',
    status: 'active',
    roles: ['Admin', 'Maintenance'],
    createdAt: '2024-01-20',
    updatedAt: '2024-01-20',
  },
  {
    id: 14,
    name: 'view_status',
    displayName: 'View Status',
    description: 'Melihat status peminjaman',
    module: 'Peminjaman',
    category: 'View',
    status: 'active',
    roles: ['Member'],
    createdAt: '2024-01-21',
    updatedAt: '2024-01-21',
  },
  {
    id: 15,
    name: 'read_limited',
    displayName: 'Read Limited',
    description: 'Akses baca terbatas',
    module: 'General',
    category: 'View',
    status: 'inactive',
    roles: ['Guest'],
    createdAt: '2024-01-22',
    updatedAt: '2024-01-22',
  },
];

export default function PermissionTable({ searchValue }: PermissionTableProps) {
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedPermission, setSelectedPermission] = useState<any>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = (permission: any) => {
    setSelectedPermission(permission);
    setDeleteModalOpen(true);
  };

  const handleEdit = (permission: any) => {
    setSelectedPermission(permission);
    setEditModalOpen(true);
  };

  const confirmDelete = async () => {
    setIsDeleting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Deleting permission:', selectedPermission);
      // Close modal after successful deletion
      setDeleteModalOpen(false);
      setSelectedPermission(null);
    } catch (error) {
      console.error('Error deleting permission:', error);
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
  const [isLoading, setIsLoading] = useState(false);

  // Filter data based on search
  const filteredData = useMemo(() => {
    if (!searchValue) return mockPermissionData;
    
    const searchTerm = searchValue.toLowerCase();
    return mockPermissionData.filter(permission => 
      permission.name.toLowerCase().includes(searchTerm) ||
      permission.displayName.toLowerCase().includes(searchTerm) ||
      permission.description.toLowerCase().includes(searchTerm) ||
      permission.module.toLowerCase().includes(searchTerm) ||
      permission.category.toLowerCase().includes(searchTerm)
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
      active: { variant: 'default' },
      inactive: { variant: 'secondary' },
    };
    
    const config = variants[status] || { variant: 'secondary' };
    
    return (
      <Badge variant={config.variant as any} className="dark:border-red-900/30 border-gray-300">
        {status === 'active' ? 'Aktif' : 'Tidak Aktif'}
      </Badge>
    );
  };

  const getCategoryBadge = (category: string) => {
    const colors: Record<string, string> = {
      'CRUD': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'Management': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'Transaction': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      'Reporting': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      'View': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
    };
    
    return (
      <Badge className={colors[category] || colors['View']}>
        {category}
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
            Daftar Permissions ({filteredData.length})
          </CardTitle>
        </div>
      </CardHeader>
      
      <CardContent>
        {/* Table for larger screens */}
        <div className="hidden md:block">
          <Table>
            <TableHeader>
              <TableRow className="dark:border-red-900/20 border-gray-200">
                <TableHead className="dark:text-gray-300 text-gray-700">Permission</TableHead>
                <TableHead className="dark:text-gray-300 text-gray-700">Deskripsi</TableHead>
                <TableHead className="dark:text-gray-300 text-gray-700">Module</TableHead>
                <TableHead className="dark:text-gray-300 text-gray-700">Kategori</TableHead>
                <TableHead className="dark:text-gray-300 text-gray-700">Status</TableHead>
                <TableHead className="text-right dark:text-gray-300 text-gray-700">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedData.map((permission) => (
                <TableRow key={permission.id} className="dark:border-red-900/20 border-gray-200 hover:dark:bg-zinc-800/50 hover:bg-gray-50">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                        <Key className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <div className="font-medium dark:text-white text-gray-900">{permission.displayName}</div>
                        <div className="text-sm dark:text-gray-400 text-gray-500 font-mono">{permission.name}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="dark:text-gray-300 text-gray-700">{permission.description}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Folder className="h-4 w-4 dark:text-gray-400 text-gray-500" />
                      <span className="dark:text-gray-300 text-gray-700">{permission.module}</span>
                    </div>
                  </TableCell>
                  <TableCell>{getCategoryBadge(permission.category)}</TableCell>
                  <TableCell>{getStatusBadge(permission.status)}</TableCell>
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
                          <Link href={`/users/permissions/${permission.id}`} className="flex items-center gap-2 w-full">
                            <Eye className="h-4 w-4" />
                            Lihat Detail
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => handleEdit(permission)}
                          className="dark:text-white text-gray-900 dark:hover:bg-zinc-800 hover:bg-gray-100"
                        >
                          <Edit className="h-4 w-4" />
                          <span>Edit</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => handleDelete(permission)}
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
          {paginatedData.map((permission) => (
            <Card key={permission.id} className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-200">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                    <Key className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="font-medium dark:text-white text-gray-900 truncate">{permission.displayName}</div>
                      {getStatusBadge(permission.status)}
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="dark:text-gray-400 text-gray-500 font-mono">{permission.name}</div>
                      <div className="dark:text-gray-300 text-gray-700">{permission.description}</div>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Folder className="h-3 w-3 dark:text-gray-400 text-gray-500" />
                          <span className="dark:text-gray-300 text-gray-700">{permission.module}</span>
                        </div>
                        {getCategoryBadge(permission.category)}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900 hover:dark:bg-zinc-800 hover:bg-gray-100"
                      >
                        <Link href={`/users/permissions/${permission.id}/edit`} className="flex items-center gap-1">
                          <Edit className="h-3 w-3" />
                          Edit
                        </Link>
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="dark:border-red-900/30 border-gray-300 dark:text-red-400 text-red-600 hover:dark:bg-red-900/20 hover:bg-red-50"
                      >
                        <Link href={`/users/permissions/${permission.id}/delete`} className="flex items-center gap-1">
                          <Trash2 className="h-3 w-3" />
                          Hapus
                        </Link>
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
            <Key className="h-12 w-12 dark:text-gray-500 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium dark:text-white text-gray-900 mb-2">Tidak ada data permission</h3>
            <p className="dark:text-gray-400 text-gray-600">
              {searchValue ? 'Tidak ada permission yang cocok dengan pencarian Anda.' : 'Belum ada data permission yang tersedia.'}
            </p>
          </div>
        )}
      </CardContent>
    
    {/* Delete Modal */}
    <DeleteModal
      isOpen={deleteModalOpen}
      onClose={() => setDeleteModalOpen(false)}
      onConfirm={confirmDelete}
      title="Hapus Permission"
      description="Menghapus permission ini akan menghapus permission dari semua role yang menggunakannya. User yang memiliki permission ini akan kehilangan akses ke fitur terkait."
      itemName={selectedPermission?.displayName || ''}
      details={selectedPermission ? [
        { label: 'Nama Permission', value: selectedPermission.name },
        { label: 'Deskripsi', value: selectedPermission.description },
        { label: 'Module', value: selectedPermission.module },
        { label: 'Kategori', value: selectedPermission.category },
        { label: 'Status', value: selectedPermission.status === 'active' ? 'Aktif' : 'Tidak Aktif' },
      ] : []}
      affectedItems={selectedPermission?.roles.map((role: string) => ({
        label: 'Role',
        value: role
      })) || []}
      isDeleting={isDeleting}
    />
  </Card>
  );
}
