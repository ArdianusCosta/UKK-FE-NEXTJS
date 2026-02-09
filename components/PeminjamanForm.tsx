'use client';

import { useState } from 'react';
import { User, Calendar, Package, Search, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { TiketGenerator } from '@/components/TiketGenerator';
import { useToast } from '@/contexts/ToastContext';

interface PeminjamanFormProps {
  isOpen: boolean;
  onClose: () => void;
  alatData: any;
}

// Mock member data
const mockMembers = [
  { id: 1, nama: 'Ahmad Rizki', email: 'ahmad.rizki@email.com' },
  { id: 2, nama: 'Siti Nurhaliza', email: 'siti.nur@email.com' },
  { id: 3, nama: 'Budi Santoso', email: 'budi.santoso@email.com' },
  { id: 4, nama: 'Dewi Lestari', email: 'dewi.lestari@email.com' },
];

export function PeminjamanForm({ isOpen, onClose, alatData }: PeminjamanFormProps) {
  const [formData, setFormData] = useState({
    memberId: '',
    tanggalPinjam: '',
    tanggalKembali: '',
    keterangan: '',
  });
  const [selectedMember, setSelectedMember] = useState(null);
  const [showTiketGenerator, setShowTiketGenerator] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { success, error } = useToast();

  const handleMemberChange = (memberId: string) => {
    const member = mockMembers.find(m => m.id.toString() === memberId);
    setSelectedMember(member);
    setFormData(prev => ({ ...prev, memberId }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulate API call untuk peminjaman
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Generate kode transaksi
      const timestamp = new Date().getTime();
      const kodeTransaksi = `TRX-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`;

      // Prepare data untuk tiket generator
      const peminjamanData = {
        kodeTransaksi,
        memberName: selectedMember?.nama || '',
        memberEmail: selectedMember?.email || '',
        alatName: alatData.nama,
        alatKode: alatData.kode,
        tanggalPinjam: formData.tanggalPinjam,
        tanggalKembali: formData.tanggalKembali,
      };

      // Show tiket generator
      setShowTiketGenerator(true);
      
      success('Peminjaman Diproses', 'Silakan generate tiket peminjaman');
    } catch (err) {
      error('Error', 'Gagal memproses peminjaman');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTiketComplete = () => {
    // Reset form
    setFormData({
      memberId: '',
      tanggalPinjam: '',
      tanggalKembali: '',
      keterangan: '',
    });
    setSelectedMember(null);
    setShowTiketGenerator(false);
    onClose();
    
    success('Peminjaman Selesai', 'Alat berhasil dipinjam dan tiket telah dibuat');
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="dark:bg-zinc-900 bg-white dark:border-red-900/20 border-gray-200 max-w-2xl">
          <DialogHeader>
            <DialogTitle className="dark:text-white text-gray-900">Form Peminjaman Alat</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Alat Info */}
            <Card className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-200">
              <CardHeader>
                <CardTitle className="dark:text-white text-gray-900 text-lg">Detail Alat</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm dark:text-gray-400 text-gray-500">Nama Alat</p>
                    <p className="font-medium dark:text-white text-gray-900">{alatData.nama}</p>
                  </div>
                  <div>
                    <p className="text-sm dark:text-gray-400 text-gray-500">Kode</p>
                    <p className="font-mono font-medium dark:text-white text-gray-900">{alatData.kode}</p>
                  </div>
                  <div>
                    <p className="text-sm dark:text-gray-400 text-gray-500">Kategori</p>
                    <Badge variant="outline" className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900">
                      {alatData.kategori}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm dark:text-gray-400 text-gray-500">Stok Tersedia</p>
                    <p className="font-medium dark:text-white text-gray-900">{alatData.stok} unit</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Member Selection */}
            <div className="space-y-2">
              <Label htmlFor="member" className="dark:text-white text-gray-900">Pilih Member *</Label>
              <Select value={formData.memberId} onValueChange={handleMemberChange}>
                <SelectTrigger className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900">
                  <SelectValue placeholder="Pilih member..." />
                </SelectTrigger>
                <SelectContent className="dark:bg-zinc-900 dark:border-red-900/30 border-gray-200">
                  {mockMembers.map((member) => (
                    <SelectItem key={member.id} value={member.id.toString()}>
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        <div>
                          <div className="font-medium">{member.nama}</div>
                          <div className="text-sm opacity-70">{member.email}</div>
                        </div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Date Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="tanggalPinjam" className="dark:text-white text-gray-900">Tanggal Pinjam *</Label>
                <Input
                  id="tanggalPinjam"
                  type="date"
                  value={formData.tanggalPinjam}
                  onChange={(e) => setFormData(prev => ({ ...prev, tanggalPinjam: e.target.value }))}
                  className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tanggalKembali" className="dark:text-white text-gray-900">Tanggal Kembali *</Label>
                <Input
                  id="tanggalKembali"
                  type="date"
                  value={formData.tanggalKembali}
                  onChange={(e) => setFormData(prev => ({ ...prev, tanggalKembali: e.target.value }))}
                  className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                  required
                />
              </div>
            </div>

            {/* Keterangan */}
            <div className="space-y-2">
              <Label htmlFor="keterangan" className="dark:text-white text-gray-900">Keterangan</Label>
              <textarea
                id="keterangan"
                value={formData.keterangan}
                onChange={(e) => setFormData(prev => ({ ...prev, keterangan: e.target.value }))}
                placeholder="Tambahkan keterangan (opsional)"
                rows={3}
                className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900 resize-none"
              />
            </div>

            {/* Summary */}
            {selectedMember && formData.tanggalPinjam && formData.tanggalKembali && (
              <Card className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-200">
                <CardContent className="p-4">
                  <h4 className="font-medium dark:text-white text-gray-900 mb-3">Ringkasan Peminjaman</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="dark:text-gray-400 text-gray-500">Member:</span>
                      <span className="dark:text-white text-gray-900">{selectedMember.nama}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="dark:text-gray-400 text-gray-500">Alat:</span>
                      <span className="dark:text-white text-gray-900">{alatData.nama}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="dark:text-gray-400 text-gray-500">Durasi:</span>
                      <span className="dark:text-white text-gray-900">
                        {formatDate(formData.tanggalPinjam)} - {formatDate(formData.tanggalKembali)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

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
                disabled={isSubmitting || !selectedMember || !formData.tanggalPinjam || !formData.tanggalKembali}
                className="bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
              >
                {isSubmitting ? 'Memproses...' : 'Pinjam Sekarang'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Tiket Generator */}
      {selectedMember && (
        <TiketGenerator
          isOpen={showTiketGenerator}
          onClose={() => setShowTiketGenerator(false)}
          peminjamanData={{
            kodeTransaksi: '', // Will be generated
            memberName: selectedMember.nama,
            memberEmail: selectedMember.email,
            alatName: alatData.nama,
            alatKode: alatData.kode,
            tanggalPinjam: formData.tanggalPinjam,
            tanggalKembali: formData.tanggalKembali,
          }}
        />
      )}
    </>
  );
}
