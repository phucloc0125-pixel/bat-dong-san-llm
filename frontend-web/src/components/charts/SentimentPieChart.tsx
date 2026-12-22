import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface SentimentPieChartProps {
  positive: number;
  negative: number;
  neutral: number;
}

export const SentimentPieChart: React.FC<SentimentPieChartProps> = ({ positive, negative, neutral }) => {
  const data = [
    { name: 'Tích cực (Positive)', value: positive, color: '#10b981' },
    { name: 'Tiêu cực (Negative)', value: negative, color: '#ef4444' },
    { name: 'Trung lập (Neutral)', value: neutral, color: '#94a3b8' },
  ];

  return (
    <div className="w-full h-72">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={65}
            outerRadius={95}
            paddingAngle={4}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip 
            formatter={(value: number) => [`${value}%`, 'Tỷ lệ']}
            contentStyle={{ backgroundColor: '#0A0E1A', borderRadius: '12px', border: '1px solid #f59e0b', color: '#f8fafc' }}
          />
          <Legend verticalAlign="bottom" height={36} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};
