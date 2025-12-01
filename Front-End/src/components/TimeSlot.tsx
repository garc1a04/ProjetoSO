import React from 'react';

interface TimeSlotProps {
  time: string;
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

export function TimeSlot({ time, selected = false, disabled = false, onClick }: TimeSlotProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`px-6 py-3 rounded-lg transition-all duration-200 min-w-[100px]
        ${selected 
          ? 'bg-[var(--color-primary)] text-white shadow-md' 
          : 'bg-white border-2 border-[var(--color-border)] text-[var(--color-text-primary)] hover:border-[var(--color-primary)]'
        }
        ${disabled 
          ? 'opacity-40 cursor-not-allowed hover:border-[var(--color-border)]' 
          : 'cursor-pointer'
        }`}
    >
      {time}
    </button>
  );
}
