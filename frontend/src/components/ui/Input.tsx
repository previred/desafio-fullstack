import type { InputHTMLAttributes } from 'react';
import { AlertCircle, Calendar } from 'lucide-react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = ({ label, error, className = '', type, ...props }: InputProps) => {
  const isDateInput = type === 'date';

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-[var(--text-primary)]">
          {label}
        </label>
      )}
      <div className="relative">
        {isDateInput && (
          <Calendar 
            className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)] pointer-events-none" 
          />
        )}
        <input
          type={type}
          className={`
            w-full px-4 py-3 bg-[var(--bg-card)] border rounded-xl
            text-[var(--text-primary)] text-sm
            placeholder:text-[var(--text-muted)]
            transition-all duration-200 ease-out
            focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)]
            hover:border-[var(--text-muted)]
            ${error 
              ? 'border-[var(--danger)] focus:ring-[var(--danger)]/20 focus:border-[var(--danger)]' 
              : 'border-[var(--border)]'
            }
            ${isDateInput ? 'pl-11' : ''}
            ${className}
          `}
          {...props}
        />
      </div>
      {error && (
        <div className="flex items-center gap-1.5 text-[var(--danger)]">
          <AlertCircle className="w-3.5 h-3.5" />
          <span className="text-xs font-medium">{error}</span>
        </div>
      )}
    </div>
  );
};
