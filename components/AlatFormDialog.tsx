'use client';

import { useState } from 'react';
import { X, Upload, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';

interface AlatFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  editingAlat: any;
}

export function AlatFormDialog({ isOpen, onClose, editingAlat }: AlatFormDialogProps) {
  const [formData, setFormData] = useState({
    nama: editingAlat?.nama || '',
    kode: editingAlat?.kode || '',
    kategori: editingAlat?.kategori || '',
    merek: editingAlat?.merek || '',
    model: editingAlat?.model || '',
    tahun: editingAlat?.tahun || '',
    kondisi: editingAlat?.kondisi || '',
    lokasi: editingAlat?.lokasi || '',
    deskripsi: editingAlat?.deskripsi || '',
    stok: editingAlat?.stok || '',
    status: editingAlat?.status || 'tersedia',
    gambar: editingAlat?.gambar || '',
  });

  const [imagePreview, setImagePreview] = useState(editingAlat?.gambar || '');

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        handleInputChange('gambar', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement save logic
    console.log('Form data:', formData);
    onClose();
  };

  const isEditing = !!editingAlat;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="dark:bg-zinc-900 bg-white dark:border-red-900/20 border-gray-200 max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="dark:text-white text-gray-900">
            {isEditing ? 'Edit Alat' : 'Tambah Alat Baru'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Image Upload Section */}
          <div className="space-y-3">
            <Label className="text-sm font-medium dark:text-white text-gray-900">Foto Alat</Label>
            <div className="flex items-center gap-4">
              <div className="relative">
                {imagePreview ? (
                  <div className="w-24 h-24 rounded-lg overflow-hidden dark:bg-zinc-800 bg-gray-100">
                    <img 
                      src={imagePreview} 
                      alt="Preview" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-24 h-24 rounded-lg dark:bg-zinc-800 bg-gray-100 flex items-center justify-center">
                    <Camera className="h-8 w-8 dark:text-gray-500 text-gray-400" />
                  </div>
                )}
              </div>
              
              <div className="flex-1">
                <input
                  type="file"
                  id="image-upload"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => document.getElementById('image-upload')?.click()}
                  className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Foto
                </Button>
                <p className="text-xs dark:text-gray-400 text-gray-500 mt-1">
                  Format: JPG, PNG, maks. 2MB
                </p>
              </div>
            </div>
          </div>

          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nama" className="dark:text-white text-gray-900">Nama Alat *</Label>
              <Input
                id="nama"
                value={formData.nama}
                onChange={(e) => handleInputChange('nama', e.target.value)}
                placeholder="Masukkan nama alat"
                className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="kode" className="dark:text-white text-gray-900">Kode Alat *</Label>
              <Input
                id="kode"
                value={formData.kode}
                onChange={(e) => handleInputChange('kode', e.target.value)}
                placeholder="Contoh: TL-001"
                className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="kategori" className="dark:text-white text-gray-900">Kategori *</Label>
              <Select value={formData.kategori} onValueChange={(value) => handleInputChange('kategori', value)}>
                <SelectTrigger className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900">
                  <SelectValue placeholder="Pilih kategori" />
                </SelectTrigger>
                <SelectContent className="dark:bg-zinc-900 dark:border-red-900/30 border-gray-200">
                  <SelectItem value="elektronik">Elektronik</SelectItem>
                  <SelectItem value="mekanik">Mekanik</SelectItem>
                  <SelectItem value="bangunan">Bangunan</SelectItem>
                  <SelectItem value="pertanian">Pertanian</SelectItem>
                  <SelectItem value="komputer">Komputer</SelectItem>
                  <SelectItem value="lainnya">Lainnya</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="merek" className="dark:text-white text-gray-900">Merek</Label>
              <Input
                id="merek"
                value={formData.merek}
                onChange={(e) => handleInputChange('merek', e.target.value)}
                placeholder="Contoh: Bosch, Makita"
                className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="model" className="dark:text-white text-gray-900">Model</Label>
              <Input
                id="model"
                value={formData.model}
                onChange={(e) => handleInputChange('model', e.target.value)}
                placeholder="Contoh: GSB 13 RE"
                className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tahun" className="dark:text-white text-gray-900">Tahun Pembuatan</Label>
              <Input
                id="tahun"
                type="number"
                value={formData.tahun}
                onChange={(e) => handleInputChange('tahun', e.target.value)}
                placeholder="Contoh: 2023"
                className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
              />
            </div>
          </div>

          {/* Status and Condition */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="kondisi" className="dark:text-white text-gray-900">Kondisi *</Label>
              <Select value={formData.kondisi} onValueChange={(value) => handleInputChange('kondisi', value)}>
                <SelectTrigger className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900">
                  <SelectValue placeholder="Pilih kondisi" />
                </SelectTrigger>
                <SelectContent className="dark:bg-zinc-900 dark:border-red-900/30 border-gray-200">
                  <SelectItem value="baik">Baik</SelectItem>
                  <SelectItem value="cukup">Cukup Baik</SelectItem>
                  <SelectItem value="rusak_ringan">Rusak Ringan</SelectItem>
                  <SelectItem value="rusak_berat">Rusak Berat</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="stok" className="dark:text-white text-gray-900">Stok *</Label>
              <Input
                id="stok"
                type="number"
                value={formData.stok}
                onChange={(e) => handleInputChange('stok', e.target.value)}
                placeholder="Jumlah stok"
                className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="status" className="dark:text-white text-gray-900">Status *</Label>
              <Select value={formData.status} onValueChange={(value) => handleInputChange('status', value)}>
                <SelectTrigger className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900">
                  <SelectValue placeholder="Pilih status" />
                </SelectTrigger>
                <SelectContent className="dark:bg-zinc-900 dark:border-red-900/30 border-gray-200">
                  <SelectItem value="tersedia">Tersedia</SelectItem>
                  <SelectItem value="dipinjam">Sedang Dipinjam</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                  <SelectItem value="rusak">Rusak</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Location and Description */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="lokasi" className="dark:text-white text-gray-900">Lokasi Penyimpanan *</Label>
              <Input
                id="lokasi"
                value={formData.lokasi}
                onChange={(e) => handleInputChange('lokasi', e.target.value)}
                placeholder="Contoh: Gudang A, Rak 2"
                className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="deskripsi" className="dark:text-white text-gray-900">Deskripsi</Label>
              <Textarea
                id="deskripsi"
                value={formData.deskripsi}
                onChange={(e) => handleInputChange('deskripsi', e.target.value)}
                placeholder="Deskripsi lengkap alat, spesifikasi, dll."
                rows={3}
                className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900 resize-none"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t dark:border-red-900/20 border-gray-200">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
            >
              Batal
            </Button>
            <Button
              type="submit"
              className="bg-red-600 text-white hover:bg-red-700"
            >
              {isEditing ? 'Update Alat' : 'Simpan Alat'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
