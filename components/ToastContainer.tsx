'use client';

import { useToast } from '@/contexts/ToastContext';
import { ToastNotification } from '@/components/ToastNotification';

export function ToastContainer() {
  const { toasts, removeToast } = useToast();

  return (
    <>
      {toasts.map((toast) => (
        <ToastNotification
          key={toast.id}
          toast={toast}
          onClose={removeToast}
        />
      ))}
    </>
  );
}
