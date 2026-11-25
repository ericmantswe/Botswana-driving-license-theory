import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
  label?: string;
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  current,
  total,
  label,
  className = ''
}) => {
  const percentage = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0;

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <div className="flex justify-between items-center text-xs font-medium text-charcoal-500 mb-1.5">
          <span>{label}</span>
          <span className="text-charcoal-700">{current} of {total} ({percentage}%)</span>
        </div>
      )}
      <div className="h-2 w-full bg-charcoal-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-charcoal-900 rounded-full transition-all duration-300 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

