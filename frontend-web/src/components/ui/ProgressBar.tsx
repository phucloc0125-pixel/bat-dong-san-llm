import React from 'react';

interface ProgressBarProps {
  progress: number;
  stage?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ progress, stage }) => {
  return (
    <div className="w-full card-dark p-5 border border-gold-500/20">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-semibold text-white flex items-center gap-2">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-gold-500"></span>
          </span>
          {stage || 'Đang xử lý phân tích...'}
        </span>
        <span className="text-sm font-bold text-gold-400">{progress}%</span>
      </div>
      <div className="w-full bg-[#0A0E1A] h-3 rounded-full overflow-hidden p-0.5 border border-white/5">
        <div
          className="bg-gradient-to-r from-gold-600 via-gold-500 to-amber-300 h-full rounded-full transition-all duration-300 ease-out shadow-gold-sm"
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        ></div>
      </div>
    </div>
  );
};
