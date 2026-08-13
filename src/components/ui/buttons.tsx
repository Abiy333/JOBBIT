import React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', ...props }, ref) => {
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center rounded-lg text-sm font-medium tracking-wide shadow-sm transition-all active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none",
          variant === 'primary' && "bg-blue-600 hover:bg-blue-700 text-white py-2.5 px-4 w-full",
          variant === 'secondary' && "bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-xs px-3 py-1.5",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';