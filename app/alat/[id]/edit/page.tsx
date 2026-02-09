'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Save, X, Upload, Camera } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/contexts/ToastContext';

// Mock data
const mockAlatData = [
  {
    id: 1,
    kode: 'TL-001',
    nama: 'Bor Listrik Makita',
    kategori: 'Elektronik',
    merek: 'Makita',
    model: 'GBM 13 RE',
    tahun: '2023',
    kondisi: 'Baik',
    lokasi: 'Gudang A, Rak 1',
    stok: 5,
    status: 'tersedia',
    gambar: '/api/placeholder/100/100',
    deskripsi: 'Bor listrik profesional dengan kecepatan variabel, cocok untuk pekerjaan kayu dan metal. Dilengkapi dengan LED light dan chuck 13mm.',
    spesifikasi: {
      daya: '720W',
      kecepatan: '0-2,800 rpm',
      chuck: '13mm',
      berat: '2.1kg',
      dimensi: '285 x 80 x 235mm'
    }
  },
  {
    id: 2,
    kode: 'TL-002',
    nama: 'Mesin Gerinda Bosch',
    kategori: 'Elektronik',
    merek: 'Bosch',
    model: 'GWS 750',
    tahun: '2022',
    kondisi: 'Baik',
    lokasi: 'Gudang A, Rak 2',
    stok: 3,
    status: 'dipinjam',
    gambar: '/api/placeholder/100/100',
    deskripsi: 'Mesin gerinda tangan dengan motor 750W, ideal untuk cutting, grinding, dan polishing.',
    spesifikasi: {
      daya: '750W',
      kecepatan: '11,000 rpm',
      disc: '100mm',
      berat: '1.9kg',
      dimensi: '285 x 80 x 120mm'
    }
  },
];

export default function EditAlatPage() {
  const params = useParams();
  const router = useRouter();
  const { success, error } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    kode: '',
    nama: '',
    kategori: '',
    merek: '',
    model: '',
    tahun: '',
    kondisi: '',
    lokasi: '',
    stok: '',
    status: 'tersedia',
    deskripsi: '',
    spesifikasi: {
      daya: '',
      kecepatan: '',
      berat: '',
      dimensi: '',
    },
    gambar: null,
  });

  const [errors, setErrors] = useState({});
  const [previewImage, setPreviewImage] = useState(null);
  const [existingImage, setExistingImage] = useState(null);

  const categories = [
    'Elektronik',
    'Power Tools',
    'Hand Tools',
    'Measurement',
    'Safety',
    'Cleaning',
    'Lainnya'
  ];

  const conditions = ['Baik', 'Sedang', 'Rusak'];
  const statuses = ['tersedia', 'dipinjam', 'maintenance'];

  // Load existing data
  useEffect(() => {
    const fetchAlat = async () => {
      setLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 500));
        const foundAlat = mockAlatData.find(a => a.id === parseInt(params.id));
        if (foundAlat) {
          setFormData({
            kode: foundAlat.kode,
            nama: foundAlat.nama,
            kategori: foundAlat.kategori,
            merek: foundAlat.merek,
            model: foundAlat.model,
            tahun: foundAlat.tahun,
            kondisi: foundAlat.kondisi,
            lokasi: foundAlat.lokasi,
            stok: foundAlat.stok.toString(),
            status: foundAlat.status,
            deskripsi: foundAlat.deskripsi,
            spesifikasi: foundAlat.spesifikasi,
            gambar: null,
          });
          setExistingImage(foundAlat.gambar);
        } else {
          error('Error', 'Alat tidak ditemukan');
          router.push('/alat');
        }
      } catch (err) {
        error('Error', 'Gagal memuat data alat');
      } finally {
        setLoading(false);
      }
    };

    fetchAlat();
  }, [params.id, router, error]);

  // Handle form input changes
  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  // Handle spesifikasi changes
  const handleSpesifikasiChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      spesifikasi: { ...prev.spesifikasi, [field]: value }
    }));
  };

  // Handle image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        error('Error', 'Ukuran gambar maksimal 5MB');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
        setFormData(prev => ({ ...prev, gambar: file }));
        setExistingImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  // Remove image
  const handleRemoveImage = () => {
    setPreviewImage(null);
    setExistingImage(null);
    setFormData(prev => ({ ...prev, gambar: null }));
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.nama.trim()) newErrors.nama = 'Nama alat harus diisi';
    if (!formData.kategori) newErrors.kategori = 'Kategori harus dipilih';
    if (!formData.merek.trim()) newErrors.merek = 'Merek harus diisi';
    if (!formData.model.trim()) newErrors.model = 'Model harus diisi';
    if (!formData.tahun) newErrors.tahun = 'Tahun harus diisi';
    if (!formData.kondisi) newErrors.kondisi = 'Kondisi harus dipilih';
    if (!formData.lokasi.trim()) newErrors.lokasi = 'Lokasi harus diisi';
    if (!formData.stok || formData.stok < 0) newErrors.stok = 'Stok harus diisi dengan angka positif';
    if (!formData.status) newErrors.status = 'Status harus dipilih';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      error('Form Error', 'Mohon lengkapi semua field yang diperlukan');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Update alat data
      const alatData = {
        ...formData,
        stok: parseInt(formData.stok),
        id: parseInt(params.id),
        updatedAt: new Date().toISOString(),
        gambar: previewImage || existingImage,
      };

      console.log('Alat updated:', alatData);
      success('Alat Berhasil Diperbarui', `${formData.nama} telah diperbarui`);
      
      // Redirect to detail page
      router.push(`/alat/${params.id}`);
      
    } catch (err) {
      error('Error', 'Gagal memperbarui alat. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen dark:bg-zinc-950 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 dark:bg-zinc-800 rounded w-1/4 mb-4"></div>
            <div className="h-32 bg-gray-200 dark:bg-zinc-800 rounded mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="h-64 bg-gray-200 dark:bg-zinc-800 rounded"></div>
                <div className="h-64 bg-gray-200 dark:bg-zinc-800 rounded"></div>
              </div>
              <div className="space-y-6">
                <div className="h-32 bg-gray-200 dark:bg-zinc-800 rounded"></div>
                <div className="h-48 bg-gray-200 dark:bg-zinc-800 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen dark:bg-zinc-950 bg-white">
      {/* Header */}
      <div className="dark:bg-zinc-900 bg-white border-b dark:border-red-900/20 border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link href={`/alat/${params.id}`} className="flex items-center gap-2 text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
                <ArrowLeft className="h-5 w-5" />
                <span className="dark:text-white text-gray-900">Kembali</span>
              </Link>
              <div className="flex items-center gap-2">
                <Save className="h-5 w-5 dark:text-red-400 text-red-600" />
                <div>
                  <h1 className="text-lg font-semibold dark:text-white text-gray-900">Edit Alat</h1>
                  <p className="text-sm dark:text-gray-400 text-gray-500">Perbarui informasi alat peminjaman</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Basic Information */}
              <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
                <CardHeader>
                  <CardTitle className="dark:text-white text-gray-900">Informasi Dasar</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="kode" className="dark:text-gray-300 text-gray-700">Kode Alat</Label>
                      <Input
                        id="kode"
                        value={formData.kode}
                        onChange={(e) => handleInputChange('kode', e.target.value)}
                        placeholder="Kode alat"
                        className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="nama" className="dark:text-gray-300 text-gray-700">Nama Alat *</Label>
                      <Input
                        id="nama"
                        value={formData.nama}
                        onChange={(e) => handleInputChange('nama', e.target.value)}
                        placeholder="Masukkan nama alat"
                        className={errors.nama ? 'border-red-500 dark:bg-zinc-800 dark:border-red-900/30' : 'dark:bg-zinc-800 dark:border-red-900/30 border-gray-300'}
                      />
                      {errors.nama && <p className="text-sm text-red-500">{errors.nama}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="kategori" className="dark:text-gray-300 text-gray-700">Kategori *</Label>
                      <Select value={formData.kategori} onValueChange={(value) => handleInputChange('kategori', value)}>
                        <SelectTrigger className={errors.kategori ? 'border-red-500 dark:bg-zinc-800 dark:border-red-900/30' : 'dark:bg-zinc-800 dark:border-red-900/30 border-gray-300'}>
                          <SelectValue placeholder="Pilih kategori" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category} value={category}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.kategori && <p className="text-sm text-red-500">{errors.kategori}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="merek" className="dark:text-gray-300 text-gray-700">Merek *</Label>
                      <Input
                        id="merek"
                        value={formData.merek}
                        onChange={(e) => handleInputChange('merek', e.target.value)}
                        placeholder="Masukkan merek"
                        className={errors.merek ? 'border-red-500 dark:bg-zinc-800 dark:border-red-900/30' : 'dark:bg-zinc-800 dark:border-red-900/30 border-gray-300'}
                      />
                      {errors.merek && <p className="text-sm text-red-500">{errors.merek}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="model" className="dark:text-gray-300 text-gray-700">Model *</Label>
                      <Input
                        id="model"
                        value={formData.model}
                        onChange={(e) => handleInputChange('model', e.target.value)}
                        placeholder="Masukkan model"
                        className={errors.model ? 'border-red-500 dark:bg-zinc-800 dark:border-red-900/30' : 'dark:bg-zinc-800 dark:border-red-900/30 border-gray-300'}
                      />
                      {errors.model && <p className="text-sm text-red-500">{errors.model}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tahun" className="dark:text-gray-300 text-gray-700">Tahun *</Label>
                      <Input
                        id="tahun"
                        type="number"
                        value={formData.tahun}
                        onChange={(e) => handleInputChange('tahun', e.target.value)}
                        placeholder="Masukkan tahun"
                        min="1900"
                        max={new Date().getFullYear() + 1}
                        className={errors.tahun ? 'border-red-500 dark:bg-zinc-800 dark:border-red-900/30' : 'dark:bg-zinc-800 dark:border-red-900/30 border-gray-300'}
                      />
                      {errors.tahun && <p className="text-sm text-red-500">{errors.tahun}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="kondisi" className="dark:text-gray-300 text-gray-700">Kondisi *</Label>
                      <Select value={formData.kondisi} onValueChange={(value) => handleInputChange('kondisi', value)}>
                        <SelectTrigger className={errors.kondisi ? 'border-red-500 dark:bg-zinc-800 dark:border-red-900/30' : 'dark:bg-zinc-800 dark:border-red-900/30 border-gray-300'}>
                          <SelectValue placeholder="Pilih kondisi" />
                        </SelectTrigger>
                        <SelectContent>
                          {conditions.map((condition) => (
                            <SelectItem key={condition} value={condition}>
                              {condition}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.kondisi && <p className="text-sm text-red-500">{errors.kondisi}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lokasi" className="dark:text-gray-300 text-gray-700">Lokasi *</Label>
                      <Input
                        id="lokasi"
                        value={formData.lokasi}
                        onChange={(e) => handleInputChange('lokasi', e.target.value)}
                        placeholder="Masukkan lokasi penyimpanan"
                        className={errors.lokasi ? 'border-red-500 dark:bg-zinc-800 dark:border-red-900/30' : 'dark:bg-zinc-800 dark:border-red-900/30 border-gray-300'}
                      />
                      {errors.lokasi && <p className="text-sm text-red-500">{errors.lokasi}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="stok" className="dark:text-gray-300 text-gray-700">Stok *</Label>
                      <Input
                        id="stok"
                        type="number"
                        value={formData.stok}
                        onChange={(e) => handleInputChange('stok', e.target.value)}
                        placeholder="Masukkan jumlah stok"
                        min="0"
                        className={errors.stok ? 'border-red-500 dark:bg-zinc-800 dark:border-red-900/30' : 'dark:bg-zinc-800 dark:border-red-900/30 border-gray-300'}
                      />
                      {errors.stok && <p className="text-sm text-red-500">{errors.stok}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="status" className="dark:text-gray-300 text-gray-700">Status *</Label>
                      <Select value={formData.status} onValueChange={(value) => handleInputChange('status', value)}>
                        <SelectTrigger className={errors.status ? 'border-red-500 dark:bg-zinc-800 dark:border-red-900/30' : 'dark:bg-zinc-800 dark:border-red-900/30 border-gray-300'}>
                          <SelectValue placeholder="Pilih status" />
                        </SelectTrigger>
                        <SelectContent>
                          {statuses.map((status) => (
                            <SelectItem key={status} value={status}>
                              {status.charAt(0).toUpperCase() + status.slice(1)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.status && <p className="text-sm text-red-500">{errors.status}</p>}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Description */}
              <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
                <CardHeader>
                  <CardTitle className="dark:text-white text-gray-900">Deskripsi</CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea
                    value={formData.deskripsi}
                    onChange={(e) => handleInputChange('deskripsi', e.target.value)}
                    placeholder="Masukkan deskripsi alat (opsional)"
                    rows={4}
                    className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300"
                  />
                </CardContent>
              </Card>

              {/* Specifications */}
              <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
                <CardHeader>
                  <CardTitle className="dark:text-white text-gray-900">Spesifikasi</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="daya" className="dark:text-gray-300 text-gray-700">Daya</Label>
                      <Input
                        id="daya"
                        value={formData.spesifikasi.daya}
                        onChange={(e) => handleSpesifikasiChange('daya', e.target.value)}
                        placeholder="Contoh: 720W"
                        className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="kecepatan" className="dark:text-gray-300 text-gray-700">Kecepatan</Label>
                      <Input
                        id="kecepatan"
                        value={formData.spesifikasi.kecepatan}
                        onChange={(e) => handleSpesifikasiChange('kecepatan', e.target.value)}
                        placeholder="Contoh: 2,800 rpm"
                        className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="berat" className="dark:text-gray-300 text-gray-700">Berat</Label>
                      <Input
                        id="berat"
                        value={formData.spesifikasi.berat}
                        onChange={(e) => handleSpesifikasiChange('berat', e.target.value)}
                        placeholder="Contoh: 2.1kg"
                        className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="dimensi" className="dark:text-gray-300 text-gray-700">Dimensi</Label>
                      <Input
                        id="dimensi"
                        value={formData.spesifikasi.dimensi}
                        onChange={(e) => handleSpesifikasiChange('dimensi', e.target.value)}
                        placeholder="Contoh: 285 x 80 x 235mm"
                        className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-300"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Image Upload */}
              <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
                <CardHeader>
                  <CardTitle className="dark:text-white text-gray-900">Gambar Alat</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {(previewImage || existingImage) ? (
                      <div className="relative">
                        <div className="w-full h-48 rounded-lg overflow-hidden">
                          <img
                            src={previewImage || existingImage}
                            alt="Preview"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={handleRemoveImage}
                          className="absolute top-2 right-2 p-1 bg-red-600 text-white rounded-full hover:bg-red-700"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="w-full h-48 border-2 border-dashed dark:border-red-900/30 border-gray-300 rounded-lg flex flex-col items-center justify-center">
                        <Camera className="h-8 w-8 text-gray-400 mb-2" />
                        <p className="text-sm text-gray-500 dark:text-gray-400">Belum ada gambar</p>
                      </div>
                    )}
                    
                    <div className="space-y-2">
                      <Label htmlFor="gambar" className="dark:text-gray-300 text-gray-700">Upload Gambar</Label>
                      <div className="flex items-center gap-2">
                        <Input
                          id="gambar"
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                        <Button
                          type="button"
                          onClick={() => document.getElementById('gambar').click()}
                          variant="outline"
                          className="flex-1 dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                        >
                          <Upload className="h-4 w-4 mr-2" />
                          {existingImage ? 'Ganti Gambar' : 'Pilih Gambar'}
                        </Button>
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Maksimal 5MB, format: JPG, PNG, GIF
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Actions */}
              <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
                <CardHeader>
                  <CardTitle className="dark:text-white text-gray-900">Aksi</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                        Menyimpan...
                      </>
                    ) : (
                      <>
                        <Save className="h-4 w-4 mr-2" />
                        Perbarui Alat
                      </>
                    )}
                  </Button>
                  <Link href={`/alat/${params.id}`}>
                    <Button variant="outline" className="w-full dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900">
                      Batal
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
