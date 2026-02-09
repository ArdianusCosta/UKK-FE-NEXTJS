'use client';

import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { useState, useEffect } from 'react';

interface Toast {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  message?: string;
  duration?: number;
}

interface ToastNotificationProps {
  toast: Toast;
  onClose: (id: string) => void;
}

export function ToastNotification({ toast, onClose }: ToastNotificationProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => onClose(toast.id), 300);
    }, toast.duration || 5000);

    return () => clearTimeout(timer);
  }, [toast.id, toast.duration, onClose]);

  const getIcon = () => {
    switch (toast.type) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-600 dark:text-white" />;
      case 'error':
        return <AlertCircle className="h-5 w-5 text-red-600 dark:text-white" />;
      case 'info':
        return <Info className="h-5 w-5 text-blue-600 dark:text-white" />;
    }
  };

  const getColorClasses = () => {
    switch (toast.type) {
      case 'success':
        return 'bg-green-50 dark:bg-green-600 border-green-200 dark:border-green-600 text-green-800 dark:text-white';
      case 'error':
        return 'bg-red-50 dark:bg-red-600 border-red-200 dark:border-red-600 text-red-800 dark:text-white';
      case 'info':
        return 'bg-blue-50 dark:bg-blue-600 border-blue-200 dark:border-blue-600 text-blue-800 dark:text-white';
    }
  };

  return (
    <div
      className={`fixed top-4 right-4 z-50 max-w-sm transform transition-all duration-300 ease-in-out ${
        isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
      }`}
    >
      <div className={`flex items-start gap-3 p-4 rounded-lg border shadow-lg ${getColorClasses()}`}>
        {getIcon()}
        <div className="flex-1 min-w-0">
          <p className="font-medium">{toast.title}</p>
          {toast.message && (
            <p className="text-sm opacity-90 mt-1">{toast.message}</p>
          )}
        </div>
        <button
          onClick={() => {
            setIsVisible(false);
            setTimeout(() => onClose(toast.id), 300);
          }}
          className="flex-shrink-0 opacity-70 hover:opacity-100 transition-opacity"
        >
          <X className={`h-4 w-4 ${
            toast.type === 'success' ? 'text-green-600 dark:text-white' :
            toast.type === 'error' ? 'text-red-600 dark:text-white' :
            'text-blue-600 dark:text-white'
          }`} />
        </button>
      </div>
    </div>
  );
}
