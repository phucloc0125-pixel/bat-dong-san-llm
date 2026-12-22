import React from 'react';
import { KeywordFreq } from '../../types';

interface WordCloudChartProps {
  keywords: KeywordFreq[];
}

export const WordCloudChart: React.FC<WordCloudChartProps> = ({ keywords }) => {
  if (!keywords || keywords.length === 0) {
    return <div className="text-center text-slate-400 py-10">Chưa có dữ liệu từ khóa</div>;
  }

  const maxValue = Math.max(...keywords.map(k => k.value), 1);
  const colors = [
    'text-sky-300 bg-sky-500/15 border-sky-500/30',
    'text-indigo-300 bg-indigo-500/15 border-indigo-500/30',
    'text-emerald-300 bg-emerald-500/15 border-emerald-500/30',
    'text-amber-300 bg-amber-500/15 border-amber-500/30',
    'text-rose-300 bg-rose-500/15 border-rose-500/30',
    'text-cyan-300 bg-cyan-500/15 border-cyan-500/30',
    'text-purple-300 bg-purple-500/15 border-purple-500/30',
  ];

  return (
    <div className="flex flex-wrap gap-2.5 items-center justify-center p-4 min-h-[220px]">
      {keywords.map((kw, idx) => {
        const ratio = kw.value / maxValue;
        const fontSize = Math.max(12, Math.min(22, 12 + ratio * 10));
        const colorClass = colors[idx % colors.length];

        return (
          <span
            key={idx}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-transform hover:scale-110 cursor-pointer shadow-sm ${colorClass}`}
            style={{ fontSize: `${fontSize}px`, fontWeight: ratio > 0.5 ? 700 : 500 }}
          >
            <span>#{kw.text}</span>
            <span className="text-[10px] bg-black/30 px-1.5 py-0.5 rounded-full opacity-90 font-bold">
              {kw.value}
            </span>
          </span>
        );
      })}
    </div>
  );
};
