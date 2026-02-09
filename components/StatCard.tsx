import { Type as type, LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: string;
}

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
}: StatCardProps) {
  return (
    <div className="group relative rounded-lg border dark:border-red-900/30 border-gray-200 dark:bg-zinc-900/50 bg-white p-6 transition-all duration-300 dark:hover:border-red-600/50 hover:border-red-300 dark:hover:bg-zinc-800/50 hover:bg-gray-50 dark:hover:shadow-[0_0_15px_rgba(220,38,38,0.15)] hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium dark:text-gray-400 text-gray-600">{title}</p>
          <p className="mt-2 text-3xl font-bold dark:text-white text-gray-900">{value}</p>
          {subtitle && <p className="mt-1 text-xs dark:text-gray-500 text-gray-500">{subtitle}</p>}
          {trend && (
            <p className="mt-2 text-xs font-medium text-red-500">{trend}</p>
          )}
        </div>
        <div className="rounded-lg dark:bg-gradient-to-br dark:from-red-600/20 dark:to-red-700/10 bg-red-50 p-3">
          <Icon className="h-6 w-6 text-red-500" />
        </div>
      </div>
    </div>
  );
}
