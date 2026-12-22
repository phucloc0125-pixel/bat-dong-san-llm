import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendPoint } from '../../types';

interface TrendLineChartProps {
  data: TrendPoint[];
}

export const TrendLineChart: React.FC<TrendLineChartProps> = ({ data }) => {
  return (
    <div className="w-full h-72">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
          <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ backgroundColor: '#0A0E1A', borderRadius: '12px', border: '1px solid #f59e0b', color: '#f8fafc' }}
          />
          <Legend verticalAlign="top" height={36} />
          <Line type="monotone" dataKey="positive" name="Tích cực" stroke="#10b981" strokeWidth={2.5} dot={{ r: 3 }} />
          <Line type="monotone" dataKey="negative" name="Tiêu cực" stroke="#ef4444" strokeWidth={2.5} dot={{ r: 3 }} />
          <Line type="monotone" dataKey="neutral" name="Trung lập" stroke="#94a3b8" strokeWidth={2} dot={{ r: 2 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
