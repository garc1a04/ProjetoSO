import React from 'react';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export function Textarea({ 
  label, 
  error, 
  helperText, 
  className = '',
  ...props 
}: TextareaProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block mb-2 text-[var(--color-text-primary)]">
          {label}
        </label>
      )}
      <textarea
        className={`w-full px-4 py-3 bg-white border rounded-lg transition-all duration-200 resize-none
          ${error 
            ? 'border-[var(--color-error)] focus:border-[var(--color-error)] focus:ring-2 focus:ring-red-100' 
            : 'border-[var(--color-border)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-blue-50'
          }
          disabled:bg-gray-50 disabled:cursor-not-allowed
          placeholder:text-[var(--color-text-tertiary)]
          ${className}`}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-[var(--color-error)]">{error}</p>
      )}
      {helperText && !error && (
        <p className="mt-1 text-sm text-[var(--color-text-secondary)]">{helperText}</p>
      )}
    </div>
  );
}
