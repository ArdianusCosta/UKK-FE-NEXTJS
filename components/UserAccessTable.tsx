'use client';

import { useState, useMemo } from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown, Search, Download, Plus, Eye, Edit, Trash2, MoreVertical, Shield, UserCheck, Calendar, MoreHorizontal } from 'lucide-react';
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

interface UserAccessTableProps {
  searchValue: string;
}

// Mock data for demonstration
const mockUserAccessData = [
  {
    id: 1,
    name: 'Ahmad Supriadi',
    email: 'ahmad.supriadi@sipinjam.com',
    username: 'ahmad.supriadi',
    role: 'Super Admin',
    status: 'active',
    lastLogin: '2024-03-10 14:30:00',
    createdAt: '2024-01-15',
    permissions: ['create', 'read', 'update', 'delete', 'manage_users', 'manage_roles', 'manage_permissions'],
    avatar: '/api/placeholder/40/40',
  },
  {
    id: 2,
    name: 'Siti Nurhaliza',
    email: 'siti.nurhaliza@sipinjam.com',
    username: 'siti.nurhaliza',
    role: 'Admin',
    status: 'active',
    lastLogin: '2024-03-10 09:15:00',
    createdAt: '2024-01-16',
    permissions: ['create', 'read', 'update', 'manage_alat', 'manage_peminjaman', 'manage_pengembalian'],
    avatar: '/api/placeholder/40/40',
  },
  {
    id: 3,
    name: 'Budi Santoso',
    email: 'budi.santoso@sipinjam.com',
    username: 'budi.santoso',
    role: 'Operator',
    status: 'active',
    lastLogin: '2024-03-10 08:45:00',
    createdAt: '2024-01-17',
    permissions: ['read', 'create_peminjaman', 'create_pengembalian', 'view_laporan'],
    avatar: '/api/placeholder/40/40',
  },
  {
    id: 4,
    name: 'Dewi Lestari',
    email: 'dewi.lestari@sipinjam.com',
    username: 'dewi.lestari',
    role: 'Member',
    status: 'active',
    lastLogin: '2024-03-09 16:20:00',
    createdAt: '2024-01-18',
    permissions: ['read', 'create_peminjaman', 'view_status'],
    avatar: '/api/placeholder/40/40',
  },
  {
    id: 5,
    name: 'Eko Prasetyo',
    email: 'eko.prasetyo@sipinjam.com',
    username: 'eko.prasetyo',
    role: 'Maintenance',
    status: 'active',
    lastLogin: '2024-03-10 07:30:00',
    createdAt: '2024-02-01',
    permissions: ['read', 'update_alat_status', 'create_maintenance'],
    avatar: '/api/placeholder/40/40',
  },
  {
    id: 6,
    name: 'Fitri Handayani',
    email: 'fitri.handayani@sipinjam.com',
    username: 'fitri.handayani',
    role: 'Viewer',
    status: 'inactive',
    lastLogin: '2024-03-05 11:00:00',
    createdAt: '2024-01-20',
    permissions: ['read', 'view_laporan'],
    avatar: '/api/placeholder/40/40',
  },
  {
    id: 7,
    name: 'Gunawan Wijaya',
    email: 'gunawan.wijaya@sipinjam.com',
    username: 'gunawan.wijaya',
    role: 'Member',
    status: 'active',
    lastLogin: '2024-03-10 10:15:00',
    createdAt: '2024-01-21',
    permissions: ['read', 'create_peminjaman', 'view_status'],
    avatar: '/api/placeholder/40/40',
  },
  {
    id: 8,
    name: 'Hana Permata',
    email: 'hana.permata@sipinjam.com',
    username: 'hana.permata',
    role: 'Operator',
    status: 'active',
    lastLogin: '2024-03-10 13:45:00',
    createdAt: '2024-01-22',
    permissions: ['read', 'create_peminjaman', 'create_pengembalian', 'view_laporan'],
    avatar: '/api/placeholder/40/40',
  },
  {
    id: 9,
    name: 'Irfan Hakim',
    email: 'irfan.hakim@sipinjam.com',
    username: 'irfan.hakim',
    role: 'Admin',
    status: 'active',
    lastLogin: '2024-03-10 12:00:00',
    createdAt: '2024-02-15',
    permissions: ['create', 'read', 'update', 'manage_alat', 'manage_peminjaman', 'manage_pengembalian'],
    avatar: '/api/placeholder/40/40',
  },
  {
    id: 10,
    name: 'Julia Rahmawati',
    email: 'julia.rahmawati@sipinjam.com',
    username: 'julia.rahmawati',
    role: 'Member',
    status: 'active',
    lastLogin: '2024-03-09 15:30:00',
    createdAt: '2024-02-20',
    permissions: ['read', 'create_peminjaman', 'view_status'],
    avatar: '/api/placeholder/40/40',
  },
];

export default function UserAccessTable({ searchValue }: UserAccessTableProps) {
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = (user: any) => {
    setSelectedUser(user);
    setDeleteModalOpen(true);
  };

  const handleEdit = (user: any) => {
    setSelectedUser(user);
    setEditModalOpen(true);
  };

  const confirmDelete = async () => {
    setIsDeleting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Deleting user:', selectedUser);
      // Close modal after successful deletion
      setDeleteModalOpen(false);
      setSelectedUser(null);
    } catch (error) {
      console.error('Error deleting user:', error);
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
    if (!searchValue) return mockUserAccessData;
    
    const searchTerm = searchValue.toLowerCase();
    return mockUserAccessData.filter(user => 
      user.name.toLowerCase().includes(searchTerm) ||
      user.email.toLowerCase().includes(searchTerm) ||
      user.username.toLowerCase().includes(searchTerm) ||
      user.role.toLowerCase().includes(searchTerm)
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

  const getRoleBadge = (role: string) => {
    const colors: Record<string, string> = {
      'Super Admin': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      'Admin': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      'Operator': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'Member': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'Maintenance': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      'Viewer': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
    };
    
    return (
      <Badge className={colors[role] || colors['Member']}>
        {role}
      </Badge>
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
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
            Daftar User Access ({filteredData.length})
          </CardTitle>
        </div>
      </CardHeader>
      
      <CardContent>
        {/* Table for larger screens */}
        <div className="hidden md:block">
          <Table>
            <TableHeader>
              <TableRow className="dark:border-red-900/20 border-gray-200">
                <TableHead className="dark:text-gray-300 text-gray-700">User</TableHead>
                <TableHead className="dark:text-gray-300 text-gray-700">Role</TableHead>
                <TableHead className="dark:text-gray-300 text-gray-700">Status</TableHead>
                <TableHead className="dark:text-gray-300 text-gray-700">Permissions</TableHead>
                <TableHead className="dark:text-gray-300 text-gray-700">Last Login</TableHead>
                <TableHead className="text-right dark:text-gray-300 text-gray-700">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedData.map((user) => (
                <TableRow key={user.id} className="dark:border-red-900/20 border-gray-200 hover:dark:bg-zinc-800/50 hover:bg-gray-50">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden dark:bg-zinc-800 bg-gray-100">
                        <img 
                          src={user.avatar} 
                          alt={user.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="font-medium dark:text-white text-gray-900">{user.name}</div>
                        <div className="text-sm dark:text-gray-400 text-gray-500">{user.email}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{getRoleBadge(user.role)}</TableCell>
                  <TableCell>{getStatusBadge(user.status)}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 dark:text-gray-400 text-gray-500" />
                      <span className="font-medium dark:text-white text-gray-900">{user.permissions.length}</span>
                      <span className="text-sm dark:text-gray-400 text-gray-500">permissions</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm dark:text-gray-300 text-gray-700">
                      {formatDate(user.lastLogin.split(' ')[0])}
                    </div>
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
                          className="dark:text-white text-gray-900 dark:hover:bg-zinc-800 hover:bg-gray-100"
                        >
                          <Link href={`/users/${user.id}`} className="flex items-center gap-2 w-full">
                            <Eye className="h-4 w-4" />
                            Lihat Detail
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => handleEdit(user)}
                          className="dark:text-white text-gray-900 dark:hover:bg-zinc-800 hover:bg-gray-100"
                        >
                          <Edit className="h-4 w-4" />
                          <span>Edit</span>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator className="dark:border-red-900/20 border-gray-200" />
                        <DropdownMenuItem 
                          onClick={() => handleDelete(user)}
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
          {paginatedData.map((user) => (
            <Card key={user.id} className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-200">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden dark:bg-zinc-700 bg-gray-100 flex-shrink-0">
                    <img 
                      src={user.avatar} 
                      alt={user.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="font-medium dark:text-white text-gray-900 truncate">{user.name}</div>
                      {getStatusBadge(user.status)}
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="dark:text-gray-400 text-gray-500">{user.email}</div>
                      <div className="flex items-center gap-4">
                        {getRoleBadge(user.role)}
                        <div className="flex items-center gap-1">
                          <Shield className="h-3 w-3 dark:text-gray-400 text-gray-500" />
                          <span className="dark:text-gray-300 text-gray-700">{user.permissions.length} perms</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3 dark:text-gray-400 text-gray-500" />
                        <span className="dark:text-gray-300 text-gray-700">Last: {formatDate(user.lastLogin.split(' ')[0])}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900 hover:dark:bg-zinc-800 hover:bg-gray-100"
                      >
                        <Link href={`/users/${user.id}/edit`} className="flex items-center gap-1">
                          <Edit className="h-3 w-3" />
                          Edit
                        </Link>
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="dark:border-red-900/30 border-gray-300 dark:text-red-400 text-red-600 hover:dark:bg-red-900/20 hover:bg-red-50"
                      >
                        <Link href={`/users/${user.id}/delete`} className="flex items-center gap-1">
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
            <UserCheck className="h-12 w-12 dark:text-gray-500 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium dark:text-white text-gray-900 mb-2">Tidak ada data user</h3>
            <p className="dark:text-gray-400 text-gray-600">
              {searchValue ? 'Tidak ada user yang cocok dengan pencarian Anda.' : 'Belum ada data user yang tersedia.'}
            </p>
          </div>
        )}
      </CardContent>
    
    {/* Delete Modal */}
    <DeleteModal
      isOpen={deleteModalOpen}
      onClose={() => setDeleteModalOpen(false)}
      onConfirm={confirmDelete}
      title="Hapus User"
      description="Menghapus user ini akan menghapus semua data terkait termasuk riwayat peminjaman, pengembalian, dan semua akses ke sistem. User tidak akan bisa login kembali dan semua data peminjaman akan dihapus permanen."
      itemName={selectedUser?.name || ''}
      details={selectedUser ? [
        { label: 'Email', value: selectedUser.email },
        { label: 'Username', value: selectedUser.username },
        { label: 'Role', value: selectedUser.role },
        { label: 'Status', value: selectedUser.status === 'active' ? 'Aktif' : 'Tidak Aktif' },
        { label: 'Terakhir Login', value: selectedUser.lastLogin },
        { label: 'Bergabung Sejak', value: selectedUser.createdAt },
      ] : []}
      affectedItems={selectedUser?.permissions.map((perm: string) => ({
        label: 'Permission',
        value: perm
      })) || []}
      isDeleting={isDeleting}
    />
  </Card>
  );
}
