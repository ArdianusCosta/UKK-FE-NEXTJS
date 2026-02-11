'use client';

import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, Package, Users, AlertCircle } from 'lucide-react';

// Mock data untuk charts
const monthlyBorrowingData = [
  { month: 'Jan', peminjaman: 45, pengembalian: 42 },
  { month: 'Feb', peminjaman: 52, pengembalian: 48 },
  { month: 'Mar', peminjaman: 38, pengembalian: 40 },
  { month: 'Apr', peminjaman: 65, pengembalian: 58 },
  { month: 'Mei', peminjaman: 48, pengembalian: 45 },
  { month: 'Jun', peminjaman: 58, pengembalian: 52 },
];

const categoryDistribution = [
  { name: 'Alat Musik', value: 35, color: '#ef4444' },
  { name: 'Alat Olahraga', value: 28, color: '#3b82f6' },
  { name: 'Elektronik', value: 22, color: '#10b981' },
  { name: 'Pertukangan', value: 15, color: '#f59e0b' },
];

const weeklyActivityData = [
  { day: 'Sen', aktif: 12, selesai: 8 },
  { day: 'Sel', aktif: 15, selesai: 10 },
  { day: 'Rab', aktif: 18, selesai: 14 },
  { day: 'Kam', aktif: 22, selesai: 16 },
  { day: 'Jum', aktif: 28, selesai: 24 },
  { day: 'Sab', aktif: 35, selesai: 30 },
  { day: 'Min', aktif: 20, selesai: 18 },
];

const topBorrowedItems = [
  { name: 'Gitar Akustik', count: 24 },
  { name: 'Bor Listrik', count: 18 },
  { name: 'Treadmill', count: 15 },
  { name: 'Kamera DSLR', count: 12 },
  { name: 'Palu Godam', count: 10 },
];

interface ChartCardProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  description?: string;
}

function ChartCard({ title, icon, children, description }: ChartCardProps) {
  return (
    <Card className="dark:bg-zinc-800 dark:border-red-900/30 border-gray-200">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium dark:text-white text-gray-900">
          {title}
        </CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        {description && (
          <p className="text-xs dark:text-gray-400 text-gray-600 mb-4">
            {description}
          </p>
        )}
        {children}
      </CardContent>
    </Card>
  );
}

export function MonthlyTrendChart() {
  return (
    <ChartCard 
      title="Trend Peminjaman Bulanan" 
      icon={<TrendingUp className="h-4 w-4 text-red-600 dark:text-red-400" />}
      description="Perbandingan peminjaman vs pengembalian 6 bulan terakhir"
    >
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={monthlyBorrowingData}>
          <CartesianGrid strokeDasharray="3 3" className="dark:stroke-zinc-700 stroke-gray-200" />
          <XAxis 
            dataKey="month" 
            className="dark:text-gray-400 text-gray-600"
            tick={{ fontSize: 12 }}
          />
          <YAxis 
            className="dark:text-gray-400 text-gray-600"
            tick={{ fontSize: 12 }}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'var(--background)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
            }}
            labelStyle={{ color: 'var(--foreground)' }}
          />
          <Line 
            type="monotone" 
            dataKey="peminjaman" 
            stroke="#ef4444" 
            strokeWidth={3}
            dot={{ 
              fill: '#ef4444', 
              r: 5,
              strokeWidth: 2,
              stroke: '#ffffff'
            }}
            activeDot={{ 
              r: 7,
              fill: '#ef4444',
              stroke: '#ffffff',
              strokeWidth: 2
            }}
            name="Peminjaman"
          />
          <Line 
            type="monotone" 
            dataKey="pengembalian" 
            stroke="#10b981" 
            strokeWidth={3}
            dot={{ 
              fill: '#10b981', 
              r: 5,
              strokeWidth: 2,
              stroke: '#ffffff'
            }}
            activeDot={{ 
              r: 7,
              fill: '#10b981',
              stroke: '#ffffff',
              strokeWidth: 2
            }}
            name="Pengembalian"
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function CategoryDistributionChart() {
  return (
    <ChartCard 
      title="Distribusi Kategori Alat" 
      icon={<Package className="h-4 w-4 text-blue-600 dark:text-blue-400" />}
      description="Persentase alat berdasarkan kategori"
    >
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={categoryDistribution}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => {
              const percentage = (percent * 100).toFixed(0);
              return (
                <tspan 
                  style={{ 
                    fontSize: '12px', 
                    fontWeight: 'bold',
                    fill: 'hsl(var(--foreground))'
                  }}
                >
                  {`${name} ${percentage}%`}
                </tspan>
              );
            }}
            outerRadius={90}
            innerRadius={40}
            paddingAngle={2}
            fill="#8884d8"
            dataKey="value"
          >
            {categoryDistribution.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{
              backgroundColor: 'hsl(var(--background))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '12px',
              boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
            }}
            labelStyle={{ 
              color: 'hsl(var(--foreground))',
              fontWeight: 'bold'
            }}
            itemStyle={{
              color: 'hsl(var(--muted-foreground))',
              fontSize: '12px'
            }}
          />
          <Legend 
            wrapperStyle={{ 
              fontSize: '13px',
              paddingTop: '20px'
            }}
            iconType="circle"
            formatter={(value, entry: any) => (
              <span style={{ color: 'hsl(var(--foreground))' }}>
                {value} ({entry.payload.value})
              </span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function WeeklyActivityChart() {
  return (
    <ChartCard 
      title="Aktivitas Mingguan" 
      icon={<Users className="h-4 w-4 text-green-600 dark:text-green-400" />}
      description="Peminjaman aktif vs selesai per hari"
    >
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={weeklyActivityData}>
          <CartesianGrid strokeDasharray="3 3" className="dark:stroke-zinc-700 stroke-gray-200" />
          <XAxis 
            dataKey="day" 
            className="dark:text-gray-400 text-gray-600"
            tick={{ fontSize: 12 }}
          />
          <YAxis 
            className="dark:text-gray-400 text-gray-600"
            tick={{ fontSize: 12 }}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'var(--background)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
            }}
            labelStyle={{ color: 'var(--foreground)' }}
          />
          <Bar 
            dataKey="aktif" 
            fill="#ef4444" 
            name="Aktif"
            radius={[8, 8, 0, 0]}
            animationDuration={1000}
          />
          <Bar 
            dataKey="selesai" 
            fill="#10b981" 
            name="Selesai"
            radius={[8, 8, 0, 0]}
            animationDuration={1200}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function TopBorrowedChart() {
  return (
    <ChartCard 
      title="Alat Paling Banyak Dipinjam" 
      icon={<AlertCircle className="h-4 w-4 text-orange-600 dark:text-orange-400" />}
      description="5 alat dengan peminjaman tertinggi bulan ini"
    >
      <ResponsiveContainer width="100%" height={300}>
        <BarChart 
          data={topBorrowedItems} 
          layout="horizontal"
          margin={{ top: 5, right: 30, left: 80, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" className="dark:stroke-zinc-700 stroke-gray-200" />
          <XAxis 
            type="number" 
            className="dark:text-gray-400 text-gray-600"
            tick={{ fontSize: 12 }}
          />
          <YAxis 
            type="category" 
            dataKey="name"
            className="dark:text-gray-400 text-gray-600"
            tick={{ fontSize: 12 }}
            width={75}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'var(--background)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
            }}
            labelStyle={{ color: 'var(--foreground)' }}
          />
          <Bar 
            dataKey="count" 
            fill="#f59e0b" 
            radius={[0, 8, 8, 0]}
            animationDuration={1500}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
