import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  onBack?: () => void;
  subtitle?: string;
}

export function PageHeader({ title, onBack, subtitle }: PageHeaderProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-4 mb-2">
        {onBack && (
          <button
            onClick={onBack}
            className="p-2 hover:bg-white rounded-lg transition-all duration-200"
          >
            <ArrowLeft className="w-6 h-6 text-[var(--color-primary)]" />
          </button>
        )}
        <h2 className="text-[var(--color-primary)]">{title}</h2>
      </div>
      {subtitle && (
        <p className="text-[var(--color-text-secondary)] ml-14">{subtitle}</p>
      )}
    </div>
  );
}
