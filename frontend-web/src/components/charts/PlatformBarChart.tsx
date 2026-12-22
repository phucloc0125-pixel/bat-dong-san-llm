import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface PlatformBarChartProps {
  distribution: Record<string, number>;
}

export const PlatformBarChart: React.FC<PlatformBarChartProps> = ({ distribution }) => {
  const data = Object.entries(distribution).map(([key, value]) => ({
    platform: key.charAt(0).toUpperCase() + key.slice(1),
    posts: value,
  }));

  const colors = ['#1877f2', '#1da1f2', '#f59e0b', '#8b5cf6'];

  return (
    <div className="w-full h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
          <XAxis dataKey="platform" tick={{ fontSize: 12, fill: '#cbd5e1' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <Tooltip 
            formatter={(val: number) => [`${val} bài viết`, 'Số lượng']}
            contentStyle={{ backgroundColor: '#0A0E1A', borderRadius: '12px', border: '1px solid #f59e0b', color: '#f8fafc' }}
          />
          <Bar dataKey="posts" radius={[6, 6, 0, 0]}>
            {data.map((_, index) => (
              <Cell key={`bar-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
