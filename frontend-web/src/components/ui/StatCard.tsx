import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string;
  color?: 'gold' | 'blue' | 'green' | 'red' | 'purple';
}

const colorMap = {
  gold:   { icon: 'bg-gold-500/15 border-gold-500/20 text-gold-400',   val: 'text-gold-400',    trend: 'text-gold-500/70' },
  blue:   { icon: 'bg-blue-500/15 border-blue-500/20 text-blue-400',   val: 'text-white',        trend: 'text-slate-400' },
  green:  { icon: 'bg-emerald-500/15 border-emerald-500/20 text-emerald-400', val: 'text-white', trend: 'text-slate-400' },
  red:    { icon: 'bg-rose-500/15 border-rose-500/20 text-rose-400',   val: 'text-rose-400',     trend: 'text-rose-500/70' },
  purple: { icon: 'bg-purple-500/15 border-purple-500/20 text-purple-400', val: 'text-white',    trend: 'text-slate-400' },
};

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  trend,
  color = 'blue'
}) => {
  const c = colorMap[color] || colorMap.blue;

  return (
    <div className="card-dark p-5 hover:border-gold-500/20 transition-all group">
      <div className="flex items-start justify-between">
        <div className="min-w-0 flex-1">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2">
            {title}
          </span>
          <div className={`text-2xl font-black tracking-tight ${c.val}`}>
            {value}
          </div>
          {trend && (
            <div className={`text-[11px] mt-2 font-medium flex items-center gap-1.5 ${c.trend}`}>
              {trend}
            </div>
          )}
        </div>
        <div className={`p-2.5 rounded-xl border ${c.icon} ml-3 shrink-0`}>
          {icon}
        </div>
      </div>
    </div>
  );
};
