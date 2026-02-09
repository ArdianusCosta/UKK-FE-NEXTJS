'use client';

import { useState } from 'react';
import { X, Upload, Camera, User, Mail, Phone, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';

interface MemberFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  editingMember: any;
}

export function MemberFormDialog({ isOpen, onClose, editingMember }: MemberFormDialogProps) {
  const [formData, setFormData] = useState({
    nama: editingMember?.nama || '',
    email: editingMember?.email || '',
    phone: editingMember?.phone || '',
    joinDate: editingMember?.joinDate || new Date().toISOString().split('T')[0],
    status: editingMember?.status || 'active',
    avatar: editingMember?.avatar || '',
  });

  const [imagePreview, setImagePreview] = useState(editingMember?.avatar || '');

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
        handleInputChange('avatar', reader.result as string);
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

  const isEditing = !!editingMember;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="dark:bg-zinc-900 bg-white dark:border-red-900/20 border-gray-200 max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="dark:text-white text-gray-900">
            {isEditing ? 'Edit Member' : 'Tambah Member Baru'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Image Upload Section */}
          <div className="space-y-3">
            <Label className="text-sm font-medium dark:text-white text-gray-900">Foto Profile</Label>
            <div className="flex items-center gap-4">
              <div className="relative">
                {imagePreview ? (
                  <div className="w-20 h-20 rounded-full overflow-hidden dark:bg-zinc-800 bg-gray-100">
                    <img 
                      src={imagePreview} 
                      alt="Preview" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-20 h-20 rounded-full dark:bg-zinc-800 bg-gray-100 flex items-center justify-center">
                    <User className="h-8 w-8 dark:text-gray-500 text-gray-400" />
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
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="nama" className="dark:text-white text-gray-900">Nama Lengkap *</Label>
              <Input
                id="nama"
                value={formData.nama}
                onChange={(e) => handleInputChange('nama', e.target.value)}
                placeholder="Masukkan nama lengkap"
                className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="dark:text-white text-gray-900">Email *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="email@example.com"
                className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="dark:text-white text-gray-900">Telepon *</Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                placeholder="0812-3456-7890"
                className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="joinDate" className="dark:text-white text-gray-900">Tanggal Bergabung *</Label>
              <Input
                id="joinDate"
                type="date"
                value={formData.joinDate}
                onChange={(e) => handleInputChange('joinDate', e.target.value)}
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
                  <SelectItem value="active">Aktif</SelectItem>
                  <SelectItem value="inactive">Tidak Aktif</SelectItem>
                </SelectContent>
              </Select>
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
              {isEditing ? 'Update Member' : 'Simpan Member'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
