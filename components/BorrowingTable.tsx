'use client';

import { Clock, CheckCircle, AlertCircle } from 'lucide-react';

interface BorrowingRecord {
  id: string;
  toolName: string;
  memberName: string;
  borrowDate: string;
  returnDate: string;
  status: 'active' | 'returned' | 'overdue';
}

interface BorrowingTableProps {
  data?: BorrowingRecord[];
}

const defaultData: BorrowingRecord[] = [
  {
    id: '001',
    toolName: 'Drill Machine',
    memberName: 'Budi Santoso',
    borrowDate: '2024-02-05',
    returnDate: '2024-02-08',
    status: 'active',
  },
  {
    id: '002',
    toolName: 'Impact Driver',
    memberName: 'Siti Aminah',
    borrowDate: '2024-02-03',
    returnDate: '2024-02-10',
    status: 'active',
  },
  {
    id: '003',
    toolName: 'Circular Saw',
    memberName: 'Ahmad Hidayat',
    borrowDate: '2024-02-01',
    returnDate: '2024-02-06',
    status: 'returned',
  },
  {
    id: '004',
    toolName: 'Angle Grinder',
    memberName: 'Rini Kusuma',
    borrowDate: '2024-01-28',
    returnDate: '2024-02-04',
    status: 'overdue',
  },
  {
    id: '005',
    toolName: 'Jigsaw',
    memberName: 'Hendra Wijaya',
    borrowDate: '2024-02-06',
    returnDate: '2024-02-13',
    status: 'active',
  },
];

export function BorrowingTable({ data = defaultData }: BorrowingTableProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <Clock className="h-4 w-4 text-blue-500" />;
      case 'returned':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'overdue':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'active':
        return 'Sedang Dipinjam';
      case 'returned':
        return 'Dikembalikan';
      case 'overdue':
        return 'Terlambat';
      default:
        return status;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-blue-500/10 text-blue-400';
      case 'returned':
        return 'bg-green-500/10 text-green-400';
      case 'overdue':
        return 'bg-red-500/10 text-red-400';
      default:
        return 'bg-gray-500/10 text-gray-400';
    }
  };

  return (
    <div className="rounded-lg border dark:border-red-900/30 border-gray-200 dark:bg-zinc-900/50 bg-white">
      {/* Table Header */}
      <div className="border-b dark:border-red-900/30 border-gray-200 px-6 py-4">
        <h3 className="text-lg font-bold dark:text-white text-gray-900">Peminjaman Terbaru</h3>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b dark:border-red-900/30 border-gray-200 dark:bg-black/30 bg-gray-50">
              <th className="px-6 py-3 text-left font-semibold dark:text-gray-400 text-gray-600">
                ID
              </th>
              <th className="px-6 py-3 text-left font-semibold dark:text-gray-400 text-gray-600">
                Nama Alat
              </th>
              <th className="px-6 py-3 text-left font-semibold dark:text-gray-400 text-gray-600">
                Peminjam
              </th>
              <th className="px-6 py-3 text-left font-semibold dark:text-gray-400 text-gray-600">
                Tanggal Pinjam
              </th>
              <th className="px-6 py-3 text-left font-semibold dark:text-gray-400 text-gray-600">
                Target Kembali
              </th>
              <th className="px-6 py-3 text-left font-semibold dark:text-gray-400 text-gray-600">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((record, index) => (
              <tr
                key={record.id}
                className={`border-b dark:border-red-900/20 border-gray-100 transition-colors dark:hover:bg-black/30 hover:bg-gray-50 ${
                  index % 2 === 0 ? 'dark:bg-black/10 bg-gray-50' : ''
                }`}
              >
                <td className="px-6 py-4 dark:text-gray-300 text-gray-600 font-mono text-xs">
                  #{record.id}
                </td>
                <td className="px-6 py-4 font-medium dark:text-white text-gray-900">
                  {record.toolName}
                </td>
                <td className="px-6 py-4 dark:text-gray-300 text-gray-600">{record.memberName}</td>
                <td className="px-6 py-4 dark:text-gray-300 text-gray-600 text-xs">
                  {record.borrowDate}
                </td>
                <td className="px-6 py-4 dark:text-gray-300 text-gray-600 text-xs">
                  {record.returnDate}
                </td>
                <td className="px-6 py-4">
                  <div
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1 ${getStatusColor(
                      record.status
                    )}`}
                  >
                    {getStatusIcon(record.status)}
                    <span className="text-xs font-medium">
                      {getStatusLabel(record.status)}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="border-t dark:border-red-900/30 border-gray-200 px-6 py-3 text-xs dark:text-gray-500 text-gray-400">
        Menampilkan {data.length} dari {data.length} peminjaman
      </div>
    </div>
  );
}
