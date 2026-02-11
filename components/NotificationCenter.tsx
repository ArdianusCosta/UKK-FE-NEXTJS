'use client';

import { useState, useEffect } from 'react';
import { Bell, Cat, AlertCircle, Info, Package, Users, Calendar, TrendingUp, Wrench, AlertTriangle, CheckCircle, X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  time: string;
  read: boolean;
  icon?: React.ReactNode;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export function NotificationCenter() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'success',
      title: 'Peminjaman Berhasil',
      message: 'Gitar Akustik berhasil dipinjam oleh Ahmad Rizki',
      time: '2 menit yang lalu',
      read: false,
      icon: <Cat className="h-4 w-4 text-red-600 dark:text-red-400" />,
      action: {
        label: 'Lihat Detail',
        onClick: () => console.log('View detail')
      }
    },
    {
      id: '2',
      type: 'warning',
      title: 'Pengembalian Terlambat',
      message: 'Bor Listrik terlambat 2 hari dari jadwal',
      time: '15 menit yang lalu',
      read: false,
      icon: <AlertTriangle className="h-4 w-4" />,
      action: {
        label: 'Hubungi Member',
        onClick: () => console.log('Contact member')
      }
    },
    {
      id: '3',
      title: 'Stok Menipis',
      message: 'Treadmill tersisa 1 unit, segera lakukan penambahan stok',
      time: '1 jam yang lalu',
      read: true,
      icon: <AlertCircle className="h-4 w-4" />,
      action: {
        label: 'Tambah Stok',
        onClick: () => console.log('Add stock')
      }
    },
    {
      id: '4',
      type: 'info',
      title: 'Member Baru',
      message: 'Siti Nurhaliza bergabung sebagai member baru',
      time: '3 jam yang lalu',
      read: true,
      icon: <Users className="h-4 w-4" />,
      action: {
        label: 'Lihat Profil',
        onClick: () => console.log('View profile')
      }
    },
    {
      id: '5',
      type: 'success',
      title: 'Alat Dikembalikan',
      message: 'Kamera DSLR berhasil dikembalikan dalam kondisi baik',
      time: '5 jam yang lalu',
      read: true,
      icon: <CheckCircle className="h-4 w-4" />,
      action: {
        label: 'Lihat Riwayat',
        onClick: () => console.log('View history')
      }
    }
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />;
      case 'error':
        return <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-orange-600 dark:text-orange-400" />;
      case 'info':
        return <Info className="h-4 w-4 text-blue-600 dark:text-blue-400" />;
      default:
        return <Cat className="h-4 w-4 text-gray-600 dark:text-gray-400" />;
    }
  };

  const getNotificationStyle = (type: string) => {
    switch (type) {
      case 'success':
        return 'border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20';
      case 'error':
        return 'border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20';
      case 'warning':
        return 'border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-900/20';
      case 'info':
        return 'border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20';
      default:
        return 'border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/20';
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  return (
    <div className="relative">
      {/* Notification Bell Icon with Counter */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="relative rounded-lg p-2 dark:hover:bg-zinc-800 hover:bg-gray-200 transition-colors dark:text-white text-gray-900"
      >
        <Bell className="h-5 w-5 dark:text-gray-300" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-600 text-white text-xs rounded-full flex items-center justify-center font-medium">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </Button>

      {/* Notification Dropdown */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Notification Panel */}
          <Card className="fixed right-4 top-16 w-96 max-h-[500px] z-50 shadow-2xl border dark:border-gray-800 dark:bg-zinc-900">
            <CardHeader className="flex items-center justify-between pb-3 border-b dark:border-gray-800">
              <CardTitle className="text-lg font-semibold dark:text-white text-gray-900 flex items-center gap-2">
                <Bell className="h-5 w-5 text-red-600 dark:text-red-400" />
                Notifikasi
                {unreadCount > 0 && (
                  <Badge variant="destructive" className="ml-2">
                    {unreadCount} baru
                  </Badge>
                )}
              </CardTitle>
              <div className="flex items-center gap-2">
                {unreadCount > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={markAllAsRead}
                    className="text-xs dark:text-gray-400 text-gray-600 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded"
                  >
                    Tandai semua dibaca
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded"
                >
                  <X className="h-4 w-4 dark:text-gray-400 text-gray-600" />
                </Button>
              </div>
            </CardHeader>
            
            <CardContent className="p-0 max-h-[400px] overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-8 text-center">
                  <Bell className="h-12 w-12 dark:text-gray-600 mx-auto mb-4" />
                  <p className="dark:text-gray-400 text-gray-600">Tidak ada notifikasi</p>
                </div>
              ) : (
                <div className="divide-y dark:divide-gray-800 divide-gray-200">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={cn(
                        "p-4 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer",
                        !notification.read && "bg-blue-50 dark:bg-blue-900/10 border-l-4 border-l-blue-500"
                      )}
                      onClick={() => markAsRead(notification.id)}
                    >
                      <div className="flex items-start gap-3">
                        <div className={cn(
                          "flex-shrink-0 mt-1",
                          getNotificationStyle(notification.type)
                        )}>
                          {notification.icon || getNotificationIcon(notification.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div>
                            <h4 className={cn(
                              "text-sm font-medium dark:text-white text-gray-900",
                              !notification.read && "font-semibold"
                            )}>
                              {notification.title}
                            </h4>
                            {!notification.read && (
                              <span className="h-2 w-2 bg-blue-600 rounded-full"></span>
                            )}
                          </div>
                          <p className="text-xs dark:text-gray-400 text-gray-600 mb-2 line-clamp-2">
                            {notification.message}
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs dark:text-gray-500 text-gray-600">
                              {notification.time}
                            </span>
                            {notification.action && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  notification.action!.onClick();
                                }}
                                className="text-xs dark:text-red-400 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 px-2 py-1 h-auto"
                              >
                                {notification.action.label}
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
};
