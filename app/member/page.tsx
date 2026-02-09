'use client';

import { useState, useEffect } from 'react';
import { Plus, Search, Filter, Download, Users, Mail, Phone, Calendar, Edit, Trash2, MoreHorizontal, UserCheck, UserX } from 'lucide-react';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { CustomPagination } from '@/components/CustomPagination';
import { usePagination } from '@/hooks/use-pagination';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MemberFormDialog } from '@/components/MemberFormDialog';
import { DeleteConfirmDialog } from '@/components/DeleteConfirmDialog';

// Mock data for members
const mockMemberData = [
  {
    id: 1,
    nama: 'Ahmad Rizki',
    email: 'ahmad.rizki@email.com',
    phone: '0812-3456-7890',
    joinDate: '2023-01-15',
    status: 'active',
    totalPinjam: 7,
    activePinjam: 1,
    avatar: '/api/placeholder/40/40',
  },
  {
    id: 2,
    nama: 'Siti Nurhaliza',
    email: 'siti.nur@email.com',
    phone: '0813-9876-5432',
    joinDate: '2023-02-20',
    status: 'active',
    totalPinjam: 8,
    activePinjam: 1,
    avatar: '/api/placeholder/40/40',
  },
  {
    id: 3,
    nama: 'Budi Santoso',
    email: 'budi.santoso@email.com',
    phone: '0815-2345-6789',
    joinDate: '2023-03-10',
    status: 'inactive',
    totalPinjam: 5,
    activePinjam: 0,
    avatar: '/api/placeholder/40/40',
  },
  {
    id: 4,
    nama: 'Dewi Lestari',
    email: 'dewi.lestari@email.com',
    phone: '0816-7890-1234',
    joinDate: '2023-04-05',
    status: 'active',
    totalPinjam: 15,
    activePinjam: 3,
    avatar: '/api/placeholder/40/40',
  },
  {
    id: 5,
    nama: 'Eko Prasetyo',
    email: 'eko.prasetyo@email.com',
    phone: '0817-5678-9012',
    joinDate: '2023-05-12',
    status: 'active',
    totalPinjam: 7,
    activePinjam: 1,
    avatar: '/api/placeholder/40/40',
  },
];

// Generate additional members with consistent data
for (let i = 0; i < 15; i++) {
  mockMemberData.push({
    id: i + 6,
    nama: `Member ${i + 6}`,
    email: `member${i + 6}@email.com`,
    phone: `081${1000000000 + i}`,
    joinDate: `2023-${String((i % 12) + 1).padStart(2, '0')}-${String((i % 28) + 1).padStart(2, '0')}`,
    status: i % 3 === 0 ? 'inactive' : 'active',
    totalPinjam: (i % 20) + 1,
    activePinjam: i % 5,
    avatar: `/api/placeholder/100/100`,
  });
}

export default function MemberPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [deletingMember, setDeletingMember] = useState(null);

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

  const handleAddMember = () => {
    setEditingMember(null);
    setIsFormOpen(true);
  };

  const handleEditMember = (member: any) => {
    setEditingMember(member);
    setIsFormOpen(true);
  };

  const handleDeleteMember = (member: any) => {
    setDeletingMember(member);
    setIsDeleteOpen(true);
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setEditingMember(null);
  };

  const handleDeleteClose = () => {
    setIsDeleteOpen(false);
    setDeletingMember(null);
  };

  // Filter data based on search
  const filteredData = mockMemberData.filter(member => 
    member.nama.toLowerCase().includes(searchValue.toLowerCase()) ||
    member.email.toLowerCase().includes(searchValue.toLowerCase()) ||
    member.phone.includes(searchValue)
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
    data: filteredData,
    itemsPerPage: 8,
  });

  const getStatusBadge = (status: string) => {
    if (status === 'active') {
      return (
        <Badge variant="default" className="flex items-center gap-1">
          <UserCheck className="h-3 w-3" />
          <span>Aktif</span>
        </Badge>
      );
    } else {
      return (
        <Badge variant="secondary" className="flex items-center gap-1">
          <UserX className="h-3 w-3" />
          <span>Tidak Aktif</span>
        </Badge>
      );
    }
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
                <h1 className="text-3xl font-bold dark:text-white text-gray-900">Member</h1>
                <p className="dark:text-gray-400 text-gray-600">Kelola data member yang terdaftar dalam sistem</p>
              </div>
              
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-4 py-2 dark:bg-zinc-800 bg-gray-100 dark:text-white text-gray-900 rounded-lg hover:dark:bg-zinc-700 hover:bg-gray-200 transition-colors">
                  <Download className="h-4 w-4" />
                  <span className="hidden sm:inline">Export</span>
                </button>
                <button 
                  onClick={handleAddMember}
                  className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors shadow-[0_0_15px_rgba(220,38,38,0.3)]"
                >
                  <Plus className="h-4 w-4" />
                  <span>Tambah Member</span>
                </button>
              </div>
            </div>

            {/* Search and Filter Section */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center gap-2 dark:bg-zinc-900 bg-gray-100 rounded-lg px-4 py-2 dark:border-red-900/20 border-gray-300 border flex-1 max-w-md">
                <Search className="h-4 w-4 dark:text-gray-400 text-gray-500" />
                <input
                  type="text"
                  placeholder="Cari member..."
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

            {/* Member Table Section */}
            <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
              <CardHeader className="pb-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <CardTitle className="dark:text-white text-gray-900">
                    Daftar Member ({filteredData.length})
                  </CardTitle>
                  
                  <div className="flex items-center gap-2 text-sm dark:text-gray-400 text-gray-600">
                    <span>Menampilkan {startIndex + 1}-{endIndex} dari {filteredData.length}</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                {/* Table for larger screens */}
                <div className="hidden md:block">
                  <Table>
                    <TableHeader>
                      <TableRow className="dark:border-red-900/20 border-gray-200">
                        <TableHead className="dark:text-gray-300 text-gray-700">Member</TableHead>
                        <TableHead className="dark:text-gray-300 text-gray-700">Email</TableHead>
                        <TableHead className="dark:text-gray-300 text-gray-700">Telepon</TableHead>
                        <TableHead className="dark:text-gray-300 text-gray-700">Status</TableHead>
                        <TableHead className="dark:text-gray-300 text-gray-700">Riwayat Peminjaman</TableHead>
                        <TableHead className="text-right dark:text-gray-300 text-gray-700">Aksi</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {paginatedData.map((member) => (
                        <TableRow key={member.id} className="dark:border-red-900/20 border-gray-200 hover:dark:bg-zinc-800/50 hover:bg-gray-50">
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full overflow-hidden dark:bg-zinc-800 bg-gray-100">
                                <img 
                                  src={member.avatar} 
                                  alt={member.nama}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div>
                                <div className="font-medium dark:text-white text-gray-900">{member.nama}</div>
                                <div className="text-sm dark:text-gray-400 text-gray-500 flex items-center gap-1">
                                  <Calendar className="h-3 w-3" />
                                  {member.joinDate}
                                </div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="dark:text-gray-300 text-gray-700">{member.email}</TableCell>
                          <TableCell className="dark:text-gray-300 text-gray-700">{member.phone}</TableCell>
                          <TableCell>{getStatusBadge(member.status)}</TableCell>
                          <TableCell>
                            <div className="text-sm">
                              <div className="font-medium dark:text-white text-gray-900">{member.totalPinjam} total</div>
                              <div className="dark:text-gray-400 text-gray-500">{member.activePinjam} aktif</div>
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
                                <DropdownMenuItem className="dark:text-white text-gray-900 dark:hover:bg-zinc-800 hover:bg-gray-100">
                                  <Mail className="h-4 w-4 mr-2" />
                                  Kirim Email
                                </DropdownMenuItem>
                                <DropdownMenuItem className="dark:text-white text-gray-900 dark:hover:bg-zinc-800 hover:bg-gray-100">
                                  <Phone className="h-4 w-4 mr-2" />
                                  Lihat Detail
                                </DropdownMenuItem>
                                <DropdownMenuSeparator className="dark:border-red-900/20 border-gray-200" />
                                <DropdownMenuItem 
                                  onClick={() => handleEditMember(member)}
                                  className="dark:text-white text-gray-900 dark:hover:bg-zinc-800 hover:bg-gray-100"
                                >
                                  <Edit className="h-4 w-4 mr-2" />
                                  Edit
                                </DropdownMenuItem>
                                <DropdownMenuItem 
                                  onClick={() => handleDeleteMember(member)}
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
                  {paginatedData.map((member) => (
                    <Card key={member.id} className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-200">
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <div className="w-12 h-12 rounded-full overflow-hidden dark:bg-zinc-700 bg-gray-100 flex-shrink-0">
                            <img 
                              src={member.avatar} 
                              alt={member.nama}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <Badge variant="outline" className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900">
                                {member.nama}
                              </Badge>
                              {getStatusBadge(member.status)}
                            </div>
                            <div className="space-y-1 text-sm">
                              <div className="flex items-center gap-2">
                                <Mail className="h-3 w-3 dark:text-gray-400 text-gray-500" />
                                <span className="dark:text-gray-300 text-gray-700 truncate">{member.email}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Phone className="h-3 w-3 dark:text-gray-400 text-gray-500" />
                                <span className="dark:text-gray-300 text-gray-700">{member.phone}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Calendar className="h-3 w-3 dark:text-gray-400 text-gray-500" />
                                <span className="dark:text-gray-400 text-gray-500">{member.joinDate}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="dark:text-gray-300 text-gray-700">Riwayat: {member.totalPinjam} total, {member.activePinjam} aktif</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 mt-3">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleEditMember(member)}
                                className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900 hover:dark:bg-zinc-800 hover:bg-gray-100"
                              >
                                <Edit className="h-3 w-3 mr-1" />
                                Edit
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleDeleteMember(member)}
                                className="dark:border-red-900/30 border-gray-300 dark:text-red-400 text-red-600 hover:dark:bg-red-900/20 hover:bg-red-50"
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
                    <Users className="h-12 w-12 dark:text-gray-500 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium dark:text-white text-gray-900 mb-2">Tidak ada data member</h3>
                    <p className="dark:text-gray-400 text-gray-600">
                      {searchValue ? 'Tidak ada member yang cocok dengan pencarian Anda.' : 'Belum ada data member yang tersedia.'}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>

      {/* Form Dialog */}
      <MemberFormDialog 
        isOpen={isFormOpen}
        onClose={handleFormClose}
        editingMember={editingMember}
      />

      {/* Delete Confirmation Dialog */}
      <DeleteConfirmDialog 
        isOpen={isDeleteOpen}
        onClose={handleDeleteClose}
        item={deletingMember}
        itemType="member"
      />
    </div>
  );
}
