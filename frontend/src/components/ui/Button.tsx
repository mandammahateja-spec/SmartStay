import React from 'react';
import { cn } from '../../utils/cn';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'primary'|'secondary'|'outline'|'ghost'|'danger'; size?: 'sm'|'md'|'lg'; isLoading?: boolean; }
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant = 'primary', size = 'md', isLoading, children, disabled, ...props }, ref) => {
  const variants = { primary: 'bg-brand-500 hover:bg-brand-400 text-dark-950 font-semibold shadow-glow', secondary: 'bg-teal-600 hover:bg-teal-500 text-white', outline: 'border border-dark-600 hover:border-brand-500 hover:text-brand-400 text-dark-200', ghost: 'hover:bg-dark-800 text-dark-200', danger: 'bg-red-500/10 text-red-500 hover:bg-red-500/20 border border-red-500/50' };
  const sizes = { sm: 'px-3 py-1.5 text-sm', md: 'px-4 py-2', lg: 'px-6 py-3 text-lg' };
  return (
    <button ref={ref} className={cn('inline-flex items-center justify-center rounded-md transition-all duration-200', variants[variant], sizes[size], (disabled || isLoading) && 'opacity-50 cursor-not-allowed', className)} disabled={disabled || isLoading} {...props}>
      {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
      {children}
    </button>
  );
});
Button.displayName = 'Button';