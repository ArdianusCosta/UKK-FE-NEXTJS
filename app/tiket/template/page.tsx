'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, Settings, CheckCircle, Package, Palette, Eye } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/contexts/ToastContext';

interface Template {
  id: string;
  name: string;
  description: string;
  preview: string;
  warnaTema: string;
  warnaBg: string;
  warnaText: string;
  features: string[];
}

const templates: Template[] = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Design modern dengan warna solid dan clean layout',
    preview: 'bg-gradient-to-br from-blue-500 to-purple-600',
    warnaTema: '#3b82f6',
    warnaBg: '#eff6ff',
    warnaText: '#1e40af',
    features: ['QR Code', 'Tear Line', 'Stub', 'Professional Look']
  },
  {
    id: 'classic',
    name: 'Classic',
    description: 'Design klasik dengan border elegant dan traditional look',
    preview: 'bg-gradient-to-br from-amber-500 to-orange-600',
    warnaTema: '#d97706',
    warnaBg: '#fffbeb',
    warnaText: '#92400e',
    features: ['Elegant Border', 'Classic Typography', 'Vintage Feel', 'Professional']
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Design minimalis dengan clean layout dan simple colors',
    preview: 'bg-gradient-to-br from-gray-500 to-gray-700',
    warnaTema: '#6b7280',
    warnaBg: '#f9fafb',
    warnaText: '#374151',
    features: ['Clean Design', 'Minimal Elements', 'Monochrome', 'Modern Minimal']
  },
  {
    id: 'colorful',
    name: 'Colorful',
    description: 'Design colorful dengan vibrant colors dan playful look',
    preview: 'bg-gradient-to-br from-pink-500 to-yellow-500',
    warnaTema: '#ec4899',
    warnaBg: '#fef3c7',
    warnaText: '#be185d',
    features: ['Vibrant Colors', 'Playful Design', 'Eye-catching', 'Fun Look']
  },
  {
    id: 'corporate',
    name: 'Corporate',
    description: 'Design corporate dengan brand colors dan formal look',
    preview: 'bg-gradient-to-br from-blue-600 to-blue-800',
    warnaTema: '#2563eb',
    warnaBg: '#eff6ff',
    warnaText: '#1e40af',
    features: ['Brand Colors', 'Formal Design', 'Professional', 'Business Ready']
  },
  {
    id: 'eco',
    name: 'Eco Friendly',
    description: 'Design eco-friendly dengan earth tones dan natural colors',
    preview: 'bg-gradient-to-br from-green-500 to-emerald-600',
    warnaTema: '#059669',
    warnaBg: '#ecfdf5',
    warnaText: '#064e3b',
    features: ['Earth Tones', 'Natural Colors', 'Eco Friendly', 'Sustainable']
  },
];

export default function TemplatePage() {
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const { success, error } = useToast();

  const handleSelectTemplate = (template: Template) => {
    setSelectedTemplate(template);
    success('Template Dipilih', `Template ${template.name} telah dipilih`);
  };

  const handlePreview = (template: Template) => {
    setSelectedTemplate(template);
    setIsPreviewOpen(true);
  };

  const handleApplyTemplate = () => {
    if (selectedTemplate) {
      success('Template Diterapkan', `Template ${selectedTemplate.name} telah diterapkan ke tiket baru`);
      setIsPreviewOpen(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('id-ID');
  };

  const TiketPreview = ({ template }: { template: Template }) => {
    const mockTiket = {
      kodeTiket: 'TKT-2024-001',
      kodeTransaksi: 'TRX-001',
      memberName: 'Ahmad Rizki',
      memberEmail: 'ahmad.rizki@email.com',
      alatName: 'Bor Listrik Makita',
      alatKode: 'TL-001',
      tanggalPinjam: '2024-01-15',
      tanggalKembali: '2024-01-20',
      status: 'active',
      qrCode: 'TKT-2024-001-TRX-001',
      warnaTema: template.warnaTema,
      warnaBg: template.warnaBg,
      warnaText: template.warnaText,
      createdAt: '2024-01-15T10:30:00',
      printed: false,
    };

    return (
      <div className="max-w-md mx-auto">
        {/* Tiket Design */}
        <div 
          className="relative rounded-lg shadow-2xl overflow-hidden"
          style={{ backgroundColor: mockTiket.warnaBg }}
        >
          {/* Header Pattern */}
          <div 
            className="h-2"
            style={{ backgroundColor: mockTiket.warnaTema }}
          />
          
          {/* Main Content */}
          <div className="p-6">
            {/* Header */}
            <div className="text-center mb-6">
              <div className="flex justify-center mb-3">
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: mockTiket.warnaTema }}
                >
                  <Package className="h-8 w-8 text-white" />
                </div>
              </div>
              <h3 
                className="text-xl font-bold mb-1"
                style={{ color: mockTiket.warnaText }}
              >
                TIKET PEMINJAMAN
              </h3>
              <p 
                className="text-sm opacity-75"
                style={{ color: mockTiket.warnaText }}
              >
                Sistem Peminjaman Alat
              </p>
            </div>

            {/* Tiket Info */}
            <div className="space-y-4 mb-6">
              <div className="text-center">
                <p 
                  className="text-2xl font-mono font-bold"
                  style={{ color: mockTiket.warnaTema }}
                >
                  {mockTiket.kodeTiket}
                </p>
              </div>

              <div className="border-t border-b border-dashed" style={{ borderColor: mockTiket.warnaTema, opacity: 0.3 }}>
                <div className="py-3 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm" style={{ color: mockTiket.warnaText }}>Member:</span>
                    <span className="text-sm font-medium" style={{ color: mockTiket.warnaText }}>{mockTiket.memberName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm" style={{ color: mockTiket.warnaText }}>Alat:</span>
                    <span className="text-sm font-medium" style={{ color: mockTiket.warnaText }}>{mockTiket.alatName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm" style={{ color: mockTiket.warnaText }}>Kode:</span>
                    <span className="text-sm font-mono font-medium" style={{ color: mockTiket.warnaText }}>{mockTiket.alatKode}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm" style={{ color: mockTiket.warnaText }}>Pinjam:</span>
                  <span className="text-sm font-medium" style={{ color: mockTiket.warnaText }}>{formatDate(mockTiket.tanggalPinjam)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm" style={{ color: mockTiket.warnaText }}>Kembali:</span>
                  <span className="text-sm font-medium" style={{ color: mockTiket.warnaText }}>{formatDate(mockTiket.tanggalKembali)}</span>
                </div>
              </div>
            </div>

            {/* QR Code */}
            <div className="text-center">
              <div className="inline-block p-3 bg-white rounded-lg">
                <div className="h-24 w-24" style={{ backgroundColor: mockTiket.warnaTema }} />
              </div>
              <p className="text-xs mt-2 font-mono" style={{ color: mockTiket.warnaText }}>
                {mockTiket.qrCode}
              </p>
            </div>

            {/* Footer */}
            <div className="mt-6 pt-4 border-t" style={{ borderColor: mockTiket.warnaTema, opacity: 0.3 }}>
              <div className="flex justify-between items-center">
                <p className="text-xs" style={{ color: mockTiket.warnaText }}>
                  Dibuat: {formatDateTime(mockTiket.createdAt)}
                </p>
                <div className="flex items-center gap-1">
                  <CheckCircle className="h-3 w-3" style={{ color: mockTiket.warnaTema }} />
                  <span className="text-xs" style={{ color: mockTiket.warnaText }}>Valid</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tear Line */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t-2 border-dashed" style={{ borderColor: mockTiket.warnaTema, opacity: 0.5 }} />
            </div>
            <div className="flex justify-center">
              <div 
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ backgroundColor: mockTiket.warnaBg }}
              >
                <div className="h-4 w-4" style={{ color: mockTiket.warnaTema }} />
              </div>
            </div>
          </div>

          {/* Stub */}
          <div className="p-4 text-center">
            <p className="text-xs" style={{ color: mockTiket.warnaText, opacity: 0.7 }}>
              STUB - KEEP FOR YOUR RECORDS
            </p>
            <p className="text-xs font-mono mt-1" style={{ color: mockTiket.warnaText }}>
              {mockTiket.kodeTiket}
            </p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen dark:bg-zinc-950 bg-white">
      {/* Header */}
      <div className="dark:bg-zinc-900 bg-white border-b dark:border-red-900/20 border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link href="/tiket" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
                <ArrowLeft className="h-5 w-5" />
                <span className="dark:text-white text-gray-900">Kembali</span>
              </Link>
              <div className="flex items-center gap-2">
                <Palette className="h-5 w-5 dark:text-red-400 text-red-600" />
                <div>
                  <h1 className="text-lg font-semibold dark:text-white text-gray-900">Template Tiket</h1>
                  <p className="text-sm dark:text-gray-400 text-gray-500">Pilih template untuk tiket peminjaman</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Button
                onClick={() => {
                  success('Template Default', 'Template default telah diterapkan');
                }}
                className="dark:bg-zinc-800 bg-gray-100 dark:text-white text-gray-900 rounded-lg hover:dark:bg-zinc-700 hover:bg-gray-200 transition-colors"
              >
                <Settings className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Reset ke Default</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold dark:text-white text-gray-900 mb-2">Template Tiket</h1>
          <p className="dark:text-gray-400 text-gray-600">
            Pilih template yang sesuai dengan kebutuhan Anda untuk tiket peminjaman alat
          </p>
        </div>

        {/* Template Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template) => (
            <Card 
              key={template.id}
              className={`dark:bg-zinc-900 dark:border-red-900/20 border-gray-200 cursor-pointer transition-all duration-200 hover:dark:bg-zinc-800 hover:dark:border-red-900/30 hover:border-gray-300 ${
                selectedTemplate?.id === template.id
                  ? 'ring-2 ring-red-500 shadow-xl'
                  : ''
              }`}
              onClick={() => handleSelectTemplate(template)}
            >
              <CardContent className="p-4">
                {/* Preview */}
                <div className="h-32 rounded-t-lg mb-4" style={{ background: template.preview }} />
                
                {/* Template Info */}
                <div className="space-y-2">
                  <h3 className="font-semibold dark:text-white text-gray-900">{template.name}</h3>
                  <p className="text-sm dark:text-gray-400 text-gray-500">{template.description}</p>
                  
                  {/* Features */}
                  <div className="flex flex-wrap gap-1">
                    {template.features.slice(0, 3).map((feature, index) => (
                      <Badge 
                        key={index}
                        variant="outline" 
                        className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900 text-xs"
                      >
                        {feature}
                      </Badge>
                    ))}
                    {template.features.length > 3 && (
                      <Badge 
                        variant="outline" 
                        className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900 text-xs"
                      >
                        +{template.features.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePreview(template)}
                    className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                  >
                    <Eye className="h-3 w-3 mr-1" />
                    Preview
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handleSelectTemplate(template)}
                    className="bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
                  >
                    <Palette className="h-3 w-3 mr-1" />
                    Pilih
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Selected Template Preview */}
        {selectedTemplate && (
          <div className="mt-8">
            <Card className="dark:bg-zinc-900 dark:border-red-900/20 border-gray-200">
              <CardHeader>
                <CardTitle className="dark:text-white text-gray-900 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Palette className="h-5 w-5 dark:text-red-400 text-red-600" />
                    <span>Template: {selectedTemplate.name}</span>
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => setIsPreviewOpen(false)}
                    className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    Tutup Preview
                  </Button>
                </CardTitle>
                </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex justify-center">
                  <TiketPreview template={selectedTemplate} />
                </div>
                
                <div className="flex justify-center gap-3">
                  <Button
                    variant="outline"
                    onClick={() => setIsPreviewOpen(false)}
                    className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                  >
                    Batal
                  </Button>
                  <Button
                    onClick={handleApplyTemplate}
                    className="bg-red-600 text-white hover:bg-red-700"
                  >
                    <Settings className="h-4 w-4 mr-2" />
                    Terapkan Template
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Preview Modal */}
        {isPreviewOpen && selectedTemplate && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
              <div className="bg-white dark:bg-zinc-900 rounded-lg max-w-4xl max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold dark:text-white text-gray-900">Preview Template: {selectedTemplate.name}</h3>
                    <Button
                      variant="outline"
                      onClick={() => setIsPreviewOpen(false)}
                      className="dark:border-red-900/30 border-gray-300 dark:text-white text-gray-900"
                    >
                      <ArrowLeft className="h-4 w-4 mr-2" />
                      Tutup
                    </Button>
                  </div>
                  <div className="flex justify-center">
                    <TiketPreview template={selectedTemplate} />
                  </div>
                </div>
              </div>
            </div>
        )}
      </div>
    </div>
  );
}
