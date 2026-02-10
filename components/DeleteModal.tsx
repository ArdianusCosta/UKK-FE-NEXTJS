'use client';

import { useState } from 'react';
import { X, Trash2, AlertTriangle } from 'lucide-react';

interface DeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  itemName: string;
  details?: Array<{
    label: string;
    value: string | number;
  }>;
  affectedItems?: Array<{
    label: string;
    value: string;
  }>;
  isDeleting?: boolean;
}

export function DeleteModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  itemName,
  details,
  affectedItems,
  isDeleting = false
}: DeleteModalProps) {
  const [isConfirmed, setIsConfirmed] = useState(false);

  if (!isOpen) return null;

  const handleConfirm = () => {
    setIsConfirmed(true);
    onConfirm();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-md mx-4 bg-white dark:bg-zinc-900 rounded-lg shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b dark:border-red-900/20 border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
              <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
            </div>
            <h2 className="text-lg font-semibold dark:text-white text-gray-900">{title}</h2>
          </div>
          <button
            onClick={onClose}
            disabled={isDeleting}
            className="p-1 rounded-lg hover:dark:bg-zinc-800 hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <X className="h-5 w-5 dark:text-gray-400 text-gray-500" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          {/* Warning Message */}
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
              <div className="space-y-1">
                <h3 className="font-semibold text-red-900 dark:text-red-100 text-sm">Peringatan: Tindakan Tidak Dapat Dibatalkan</h3>
                <p className="text-red-700 dark:text-red-300 text-sm">{description}</p>
              </div>
            </div>
          </div>

          {/* Item Details */}
          <div className="dark:bg-zinc-800/50 bg-gray-50 rounded-lg p-4">
            <h3 className="font-medium dark:text-white text-gray-900 mb-2">{itemName}</h3>
            {details && (
              <div className="space-y-2">
                {details.map((detail, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span className="dark:text-gray-400 text-gray-600">{detail.label}:</span>
                    <span className="dark:text-gray-200 text-gray-800 font-medium">{detail.value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Affected Items */}
          {affectedItems && affectedItems.length > 0 && (
            <div>
              <h3 className="text-sm font-medium dark:text-white text-gray-900 mb-2">
                {affectedItems.length} {affectedItems.length === 1 ? 'Item' : 'Items'} yang Akan Terpengaruh:
              </h3>
              <div className="space-y-1 max-h-32 overflow-y-auto">
                {affectedItems.map((item, index) => (
                  <div key={index} className="flex items-center gap-2 px-3 py-2 dark:bg-zinc-800 bg-gray-50 rounded-lg">
                    <div className="w-2 h-2 rounded-full bg-red-500"></div>
                    <span className="text-sm dark:text-gray-300 text-gray-700">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t dark:border-red-900/20 border-gray-200">
          <button
            onClick={onClose}
            disabled={isDeleting}
            className="px-4 py-2 dark:bg-zinc-800 bg-gray-100 dark:text-white text-gray-900 rounded-lg hover:dark:bg-zinc-700 hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Batal
          </button>
          <button
            onClick={handleConfirm}
            disabled={isDeleting || isConfirmed}
            className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors shadow-[0_0_15px_rgba(220,38,38,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isDeleting ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Menghapus...</span>
              </>
            ) : (
              <>
                <Trash2 className="h-4 w-4" />
                <span>Hapus</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
