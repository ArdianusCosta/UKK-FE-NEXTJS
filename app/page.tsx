'use client';

import { useState, useEffect } from 'react';
import { Package, Users, Wrench, TrendingUp } from 'lucide-react';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { StatCard } from '@/components/StatCard';
import { BorrowingTable } from '@/components/BorrowingTable';
import { 
  MonthlyTrendChart, 
  CategoryDistributionChart, 
  WeeklyActivityChart, 
  TopBorrowedChart 
} from '@/components/charts/DashboardCharts';

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const htmlElement = document.documentElement;

    if (savedTheme === 'dark') {
      htmlElement.classList.add('dark');
    } else if (savedTheme === 'light') {
      htmlElement.classList.remove('dark');
    } else {
      // Default to dark mode
      htmlElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
  }, []);

  const stats = [
    {
      title: 'Total Alat',
      value: '248',
      subtitle: 'Dalam sistem',
      icon: Package,
      trend: '↑ 12 bulan ini',
    },
    {
      title: 'Sedang Dipinjam',
      value: '45',
      subtitle: 'Alat aktif',
      icon: TrendingUp,
      trend: '8 terlambat',
    },
    {
      title: 'Rusak/Maintenance',
      value: '12',
      subtitle: 'Dalam perbaikan',
      icon: Wrench,
      trend: '3 menunggu',
    },
    {
      title: 'Member Aktif',
      value: '156',
      subtitle: 'Pengguna terdaftar',
      icon: Users,
      trend: '↑ 5 bulan ini',
    },
  ];

  return (
    <div className="flex h-screen dark:bg-zinc-950 bg-white">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <Header onMenuClick={() => setSidebarOpen(true)} />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto dark:bg-zinc-950 bg-white">
          <div className="space-y-6 px-4 py-6 md:px-6 lg:px-8">
            {/* Welcome Section */}
            <div className="space-y-2">
              <h1 className="text-3xl font-bold dark:text-white text-gray-900">Dashboard</h1>
              <p className="dark:text-gray-400 text-gray-600">Selamat datang di Sistem Peminjaman Alat SiPinjam</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat, index) => (
                <StatCard
                  key={index}
                  title={stat.title}
                  value={stat.value}
                  subtitle={stat.subtitle}
                  icon={stat.icon}
                  trend={stat.trend}
                />
              ))}
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <MonthlyTrendChart />
              <CategoryDistributionChart />
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <WeeklyActivityChart />
              <TopBorrowedChart />
            </div>

            {/* Borrowing Table Section */}
            <div className="pt-4">
              <BorrowingTable />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
