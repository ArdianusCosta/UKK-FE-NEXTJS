'use client';

import { useState, useMemo } from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown, Search, Download, Plus, Eye, Edit, Trash2, MoreVertical, Shield, Users, Settings, MoreHorizontal } from 'lucide-react';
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

interface RoleTableProps {
  searchValue: string;
}

// Mock data for demonstration
const mockRoleData = [
  {
    id: 1,
    name: 'Super Admin',
    description: 'Akses penuh ke seluruh sistem',
    userCount: 1,
    permissions: ['create', 'read', 'update', 'delete', 'manage_users', 'manage_roles', 'manage_permissions'],
    status: 'active',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
  },
  {
    id: 2,
    name: 'Admin',
    description: 'Mengelola operasional harian sistem',
    userCount: 3,
    permissions: ['create', 'read', 'update', 'manage_alat', 'manage_peminjaman', 'manage_pengembalian'],
    status: 'active',
    createdAt: '2024-01-16',
    updatedAt: '2024-02-01',
  },
  {
    id: 3,
    name: 'Operator',
    description: 'Melakukan peminjaman dan pengembalian alat',
    userCount: 8,
    permissions: ['read', 'create_peminjaman', 'create_pengembalian', 'view_laporan'],
    status: 'active',
    createdAt: '2024-01-17',
    updatedAt: '2024-01-17',
  },
  {
    id: 4,
    name: 'Member',
    description: 'Pengguna biasa yang dapat meminjam alat',
    userCount: 45,
    permissions: ['read', 'create_peminjaman', 'view_status'],
    status: 'active',
    createdAt: '2024-01-18',
    updatedAt: '2024-01-18',
  },
  {
    id: 5,
    name: 'Viewer',
    description: 'Hanya dapat melihat data tanpa akses edit',
    userCount: 12,
    permissions: ['read', 'view_laporan'],
    status: 'active',
    createdAt: '2024-01-20',
    updatedAt: '2024-01-20',
  },
  {
    id: 6,
    name: 'Maintenance',
    description: 'Mengelola maintenance alat',
    userCount: 2,
    permissions: ['read', 'update_alat_status', 'create_maintenance'],
    status: 'active',
    createdAt: '2024-02-01',
    updatedAt: '2024-02-15',
  },
  {
    id: 7,
    name: 'Guest',
    description: 'Akses terbatas hanya untuk melihat',
    userCount: 0,
    permissions: ['read_limited'],
    status: 'inactive',
    createdAt: '2024-02-10',
    updatedAt: '2024-02-10',
  },
];

export default function RoleTable({ searchValue }: RoleTableProps) {
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<any>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const handleDelete = (role: any) => {
    setSelectedRole(role);
    setDeleteModalOpen(true);
  };

  const handleEdit = (role: any) => {
    setSelectedRole(role);
    setEditModalOpen(true);
  };

  const confirmDelete = async () => {
    setIsDeleting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Deleting role:', selectedRole);
      // Close modal after successful deletion
      setDeleteModalOpen(false);
      setSelectedRole(null);
    } catch (error) {
      console.error('Error deleting role:', error);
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
    if (!searchValue) return mockRoleData;
    
    const searchTerm = searchValue.toLowerCase();
    return mockRoleData.filter(role => 
      role.name.toLowerCase().includes(searchTerm) ||
      role.description.toLowerCase().includes(searchTerm) ||
      role.permissions.some(perm => perm.toLowerCase().includes(searchTerm))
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

  const getPermissionCount = (permissions: string[]) => {
    const count = permissions.length;
    return count;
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
            Daftar Role ({filteredData.length})
          </CardTitle>
        </div>
      </CardHeader>
      
      <CardContent>
        {/* Table for larger screens */}
        <div className="hidden md:block">
          <Table>
            <TableHeader>
              <TableRow className="dark:border-red-900/20 border-gray-200">
                <TableHead className="dark:text-gray-300 text-gray-700">Nama Role</TableHead>
                <TableHead className="dark:text-gray-300 text-gray-700">Deskripsi</TableHead>
                <TableHead className="dark:text-gray-300 text-gray-700">Jumlah User</TableHead>
                <TableHead className="dark:text-gray-300 text-gray-700">Permissions</TableHead>
                <TableHead className="dark:text-gray-300 text-gray-700">Status</TableHead>
                <TableHead className="text-right dark:text-gray-300 text-gray-700">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedData.map((role) => (
                <TableRow key={role.id} className="dark:border-red-900/20 border-gray-200 hover:dark:bg-zinc-800/50 hover:bg-gray-50">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                        <Shield className="h-5 w-5 text-red-600 dark:text-red-400" />
                      </div>
                      <div>
                        <div className="font-medium dark:text-white text-gray-900">{role.name}</div>
                        <div className="text-sm dark:text-gray-400 text-gray-500">ID: {role.id}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="dark:text-gray-300 text-gray-700">{role.description}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 dark:text-gray-400 text-gray-500" />
                      <span className="font-medium dark:text-white text-gray-900">{role.userCount}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Settings className="h-4 w-4 dark:text-gray-400 text-gray-500" />
                      <span className="font-medium dark:text-white text-gray-900">{getPermissionCount(role.permissions)}</span>
                      <span className="text-sm dark:text-gray-400 text-gray-500">permissions</span>
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(role.status)}</TableCell>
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
                          <Link href={`/users/roles/${role.id}`} className="flex items-center gap-2 w-full">
                            <Eye className="h-4 w-4" />
                            Lihat Detail
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => handleEdit(role)}
                          className="dark:text-white text-gray-900 dark:hover:bg-zinc-800 hover:bg-gray-100"
                        >
                          <Edit className="h-4 w-4" />
                          <span>Edit</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => handleDelete(role)}
                          className="dark:text-white text-gray-900 dark:hover:bg-zinc-800 hover:bg-gray-100"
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
          {paginatedData.map((role) => (
            <Card key={role.id} className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-200">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center flex-shrink-0">
                    <Shield className="h-6 w-6 text-red-600 dark:text-red-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="font-medium dark:text-white text-gray-900 truncate">{role.name}</div>
                      {getStatusBadge(role.status)}
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="dark:text-gray-300 text-gray-700">{role.description}</div>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Users className="h-3 w-3 dark:text-gray-400 text-gray-500" />
                          <span className="dark:text-gray-300 text-gray-700">{role.userCount} users</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Settings className="h-3 w-3 dark:text-gray-400 text-gray-500" />
                          <span className="dark:text-gray-300 text-gray-700">{getPermissionCount(role.permissions)} perms</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900 hover:dark:bg-zinc-800 hover:bg-gray-100"
                      >
                        <Link href={`/users/roles/${role.id}/edit`} className="flex items-center gap-1">
                          <Edit className="h-3 w-3" />
                          Edit
                        </Link>
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="dark:border-red-900/30 border-gray-300 dark:text-red-400 text-red-600 hover:dark:bg-red-900/20 hover:bg-red-50"
                      >
                        <Link href={`/users/roles/${role.id}/delete`} className="flex items-center gap-1">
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
            <Shield className="h-12 w-12 dark:text-gray-500 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium dark:text-white text-gray-900 mb-2">Tidak ada data role</h3>
            <p className="dark:text-gray-400 text-gray-600">
              {searchValue ? 'Tidak ada role yang cocok dengan pencarian Anda.' : 'Belum ada data role yang tersedia.'}
            </p>
          </div>
        )}
      </CardContent>
    
    {/* Delete Modal */}
    <DeleteModal
      isOpen={deleteModalOpen}
      onClose={() => setDeleteModalOpen(false)}
      onConfirm={confirmDelete}
      title="Hapus Role"
      description="Menghapus role ini akan menghapus role dari semua user yang menggunakannya dan menghapus semua permission yang terkait. User yang memiliki role ini akan kehilangan akses ke sistem."
      itemName={selectedRole?.name || ''}
      details={selectedRole ? [
        { label: 'Deskripsi', value: selectedRole.description },
        { label: 'Jumlah User', value: selectedRole.userCount },
        { label: 'Jumlah Permission', value: selectedRole.permissions.length },
        { label: 'Status', value: selectedRole.status === 'active' ? 'Aktif' : 'Tidak Aktif' },
      ] : []}
      affectedItems={selectedRole?.permissions.map((perm: string) => ({
        label: 'Permission',
        value: perm
      })) || []}
      isDeleting={isDeleting}
    />
  </Card>
  );
}
