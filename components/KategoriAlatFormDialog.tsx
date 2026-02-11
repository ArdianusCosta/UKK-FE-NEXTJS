'use client';

import { useState, useEffect } from 'react';
import { Tag, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface KategoriAlatFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  editingKategori: any;
  onSubmit: (data: { nama_kategori_alat: string; status: string }) => void;
  isLoading?: boolean;
}

export function KategoriAlatFormDialog({ 
  isOpen, 
  onClose, 
  editingKategori, 
  onSubmit,
  isLoading = false 
}: KategoriAlatFormDialogProps) {
  const [formData, setFormData] = useState({
    nama_kategori_alat: '',
    status: 'active',
  });

  useEffect(() => {
    setFormData({
      nama_kategori_alat: editingKategori?.nama_kategori_alat || '',
      status: editingKategori?.status || 'active',
    });
  }, [editingKategori]);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev: typeof formData) => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nama_kategori_alat.trim()) {
      return;
    }
    
    onSubmit(formData);
  };

  const handleClose = () => {
    if (!isLoading) {
      setFormData({ nama_kategori_alat: '', status: 'active' });
      onClose();
    }
  };

  const handleDialogChange = (open: boolean) => {
    if (!open && !isLoading) {
      setFormData({ nama_kategori_alat: '', status: 'active' });
      onClose();
    }
  };

  const isEditing = !!editingKategori;

  return (
    <Dialog open={isOpen} onOpenChange={handleDialogChange}>
      <DialogContent className="dark:bg-zinc-900 bg-white dark:border-red-900/20 border-gray-200 max-w-md">
        <DialogHeader>
          <DialogTitle className="dark:text-white text-gray-900 flex items-center gap-3">
            <div className="p-2 rounded-full bg-red-100 dark:bg-red-900/20">
              <Tag className="h-5 w-5 text-red-600 dark:text-red-400" />
            </div>
            {isEditing ? 'Edit Kategori Alat' : 'Tambah Kategori Alat Baru'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="nama_kategori_alat" className="dark:text-white text-gray-900">
                Nama Kategori Alat *
              </Label>
              <Input
                id="nama_kategori_alat"
                value={formData.nama_kategori_alat}
                onChange={(e) => handleInputChange('nama_kategori_alat', e.target.value)}
                placeholder="Masukkan nama kategori alat"
                className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                required
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="status" className="dark:text-white text-gray-900">
                Status *
              </Label>
              <Select 
                value={formData.status} 
                onValueChange={(value) => handleInputChange('status', value)}
                disabled={isLoading}
              >
                <SelectTrigger className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900">
                  <SelectValue placeholder="Pilih status" />
                </SelectTrigger>
                <SelectContent className="dark:bg-zinc-900 dark:border-red-900/30 border-gray-200">
                  <SelectItem value="active">Aktif</SelectItem>
                  <SelectItem value="inactive">Tidak Aktif</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t dark:border-red-900/20 border-gray-200">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isLoading}
              className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
            >
              Batal
            </Button>
            <Button
              type="submit"
              disabled={isLoading || !formData.nama_kategori_alat.trim() || !formData.status}
              className="bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  {isEditing ? 'Mengupdate...' : 'Menyimpan...'}
                </>
              ) : (
                <>
                  {isEditing ? 'Update Kategori' : 'Simpan Kategori'}
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
