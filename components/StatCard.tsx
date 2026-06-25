'use client';

import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  color: string;
  bgLight: string;
  textColor: string;
}

export default function StatCard({
  title,
  value,
  icon: Icon,
  color,
  bgLight,
  textColor,
}: StatCardProps) {
  return (
    <div className="bg-card rounded-xl p-6 shadow-sm border border-border hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        <div className={`${bgLight} p-3 rounded-lg`}>
          <Icon className={`${textColor} w-5 h-5`} />
        </div>
      </div>
      <p className="text-3xl font-bold mb-2">{value}</p>
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-green-500"></div>
        <span className="text-xs text-muted-foreground">Updated today</span>
      </div>
    </div>
  );
}
