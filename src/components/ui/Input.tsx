import { type InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({
  label,
  error,
  className = '',
  id,
  type = 'text',
  ...props
}, ref) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className="w-full flex flex-col gap-1">
      {label && (
        <label htmlFor={inputId} className="text-xs font-semibold text-brand-secondary/80">
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        type={type}
        className={`w-full px-4 py-3 rounded-xl border bg-white focus:outline-none transition-all duration-300 text-sm
          ${error 
            ? 'border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-500' 
            : 'border-brand-secondary/20 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary'
          } ${className}`}
        {...props}
      />
      {error && (
        <span className="text-xs text-red-500 mt-0.5">
          {error}
        </span>
      )}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;
