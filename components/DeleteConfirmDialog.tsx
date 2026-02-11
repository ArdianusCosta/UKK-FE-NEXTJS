'use client';

import { AlertTriangle, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface DeleteConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  item: any;
  itemType: string;
  onConfirm?: () => void;
  isLoading?: boolean;
}

export function DeleteConfirmDialog({ isOpen, onClose, item, itemType, onConfirm, isLoading = false }: DeleteConfirmDialogProps) {
  const handleDelete = () => {
    if (onConfirm) {
      onConfirm();
    }
  };

  const getItemTitle = () => {
    if (!item) return '';
    
    switch (itemType) {
      case 'alat':
        return item.nama || item.kode || 'item ini';
      case 'member':
        return item.nama || item.email || 'member ini';
      case 'kategori alat':
        return item.nama_kategori_alat || 'kategori alat ini';
      default:
        return 'item ini';
    }
  };

  console.log('DeleteConfirmDialog - Item:', item); // Debug log

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="dark:bg-zinc-900 bg-white dark:border-red-900/20 border-gray-200 max-w-md">
        <DialogHeader>
          <DialogTitle className="dark:text-white text-gray-900 flex items-center gap-3">
            <div className="p-2 rounded-full bg-red-100 dark:bg-red-900/20">
              <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
            </div>
            Konfirmasi Hapus
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="text-sm dark:text-gray-300 text-gray-700">
            Apakah Anda yakin ingin menghapus <strong>{getItemTitle()}</strong>?
          </div>
          
          <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900/30 rounded-lg p-3">
            <div className="flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
              <div className="text-xs text-red-700 dark:text-red-400">
                <p className="font-medium mb-1">Peringatan:</p>
                <ul className="space-y-1">
                  {itemType === 'alat' && (
                    <>
                      <li>• Data alat akan dihapus secara permanen</li>
                      <li>• Riwayat peminjaman terkait akan tetap ada</li>
                      <li>• Tindakan ini tidak dapat dibatalkan</li>
                    </>
                  )}
                  {itemType === 'member' && (
                    <>
                      <li>• Data member akan dihapus secara permanen</li>
                      <li>• Riwayat peminjaman akan tetap ada</li>
                      <li>• Tindakan ini tidak dapat dibatalkan</li>
                    </>
                  )}
                  {itemType === 'kategori alat' && (
                    <>
                      <li>• Data kategori alat akan dihapus secara permanen</li>
                      <li>• Alat yang terkait mungkin terpengaruh</li>
                      <li>• Tindakan ini tidak dapat dibatalkan</li>
                    </>
                  )}
                </ul>
              </div>
            </div>
          </div>

          {itemType === 'alat' && item && (
            <div className="dark:bg-zinc-800 bg-gray-50 rounded-lg p-3 text-xs">
              <div className="grid grid-cols-2 gap-2 dark:text-gray-300 text-gray-700">
                <div>
                  <span className="font-medium">Kode:</span> {item.kode || '-'}
                </div>
                <div>
                  <span className="font-medium">Kategori:</span> {item.kategori || '-'}
                </div>
                <div>
                  <span className="font-medium">Stok:</span> {item.stok || 0} unit
                </div>
                <div>
                  <span className="font-medium">Status:</span> {item.status || '-'}
                </div>
              </div>
            </div>
          )}

          {itemType === 'kategori alat' && item && (
            <div className="dark:bg-zinc-800 bg-gray-50 rounded-lg p-3 text-xs">
              <div className="grid grid-cols-2 gap-2 dark:text-gray-300 text-gray-700">
                <div>
                  <span className="font-medium">ID:</span> #{item.id || '-'}
                </div>
                <div>
                  <span className="font-medium">Nama Kategori:</span> {item.nama_kategori_alat || '-'}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t dark:border-red-900/20 border-gray-200">
          <Button
            variant="outline"
            onClick={onClose}
            className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
          >
            Batal
          </Button>
          <Button
            onClick={handleDelete}
            disabled={isLoading}
            className="bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Menghapus...
              </>
            ) : (
              <>
                <Trash2 className="h-4 w-4 mr-2" />
                Hapus
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
