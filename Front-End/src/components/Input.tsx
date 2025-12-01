import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
}

export function Input({ 
  label, 
  error, 
  helperText, 
  icon,
  className = '',
  type = 'text',
  ...props 
}: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block mb-2 text-[var(--color-text-primary)]">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-tertiary)]">
            {icon}
          </div>
        )}
        <input
          type={type}
          className={`w-full px-4 py-3 bg-white border rounded-lg transition-all duration-200 
            ${icon ? 'pl-12' : ''}
            ${error 
              ? 'border-[var(--color-error)] focus:border-[var(--color-error)] focus:ring-2 focus:ring-red-100' 
              : 'border-[var(--color-border)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-blue-50'
            }
            disabled:bg-gray-50 disabled:cursor-not-allowed
            placeholder:text-[var(--color-text-tertiary)]
            ${className}`}
          {...props}
        />
      </div>
      {error && (
        <p className="mt-1 text-sm text-[var(--color-error)]">{error}</p>
      )}
      {helperText && !error && (
        <p className="mt-1 text-sm text-[var(--color-text-secondary)]">{helperText}</p>
      )}
    </div>
  );
}
