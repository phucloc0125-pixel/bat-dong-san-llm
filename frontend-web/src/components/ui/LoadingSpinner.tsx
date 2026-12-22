import React from 'react';

export const LoadingSpinner: React.FC<{ text?: string }> = ({ text = 'Đang tải...' }) => {
  return (
    <div className="flex flex-col items-center justify-center p-16 gap-4">
      <div className="w-12 h-12 border-3 border-gold-500/20 border-t-gold-500 rounded-full animate-spin" 
           style={{ borderWidth: '3px' }} />
      <p className="text-sm text-slate-400 font-medium">{text}</p>
    </div>
  );
};
