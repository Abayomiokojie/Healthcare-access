import React from 'react';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'outline' | 'ghost';
  className?: string;
  isLoading?: boolean;
  children: React.ReactNode;
}

const VARIANTS: Record<string, string> = {
  primary:   'bg-blue-600 text-white hover:bg-blue-700',
  secondary: 'bg-green-600 text-white hover:bg-green-700',
  danger:    'bg-red-600 text-white hover:bg-red-700',
  outline:   'border-2 border-blue-600 text-blue-600 hover:bg-blue-50',
  ghost:     'text-gray-600 hover:bg-gray-100',
};

const Button = ({ children, variant = 'primary', className = '', isLoading = false, ...props }: ButtonProps) => (
  <button
    disabled={isLoading}
    className={`px-6 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-70 disabled:active:scale-100 ${VARIANTS[variant]} ${className}`}
    {...props}
  >
    {isLoading ? <Loader2 className="animate-spin" size={20} /> : children}
  </button>
);

export default Button;
