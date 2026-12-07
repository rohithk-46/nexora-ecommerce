import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '../../utils/format';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    const base =
      'inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 cursor-pointer';

    const variants = {
      primary:
        'bg-[#141413] text-white hover:bg-[#2a2a28] shadow-sm hover:shadow',
      secondary:
        'bg-[#f7f7f5] text-[#141413] hover:bg-[#ededeb] border border-[#e6e6e2]',
      outline:
        'border border-[#141413]/20 bg-transparent text-[#141413] hover:border-[#141413] hover:bg-[#141413]/5',
      ghost: 'bg-transparent text-[#141413] hover:bg-[#f7f7f5]',
    };

    const sizes = {
      sm: 'h-9 px-4 text-xs',
      md: 'h-11 px-6 text-sm',
      lg: 'h-13 px-8 text-base',
    };

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
