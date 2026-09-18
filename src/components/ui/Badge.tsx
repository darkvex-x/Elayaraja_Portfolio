import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'outline' | 'ghost';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ 
  children, 
  variant = 'default',
  className = ''
}) => {
  const baseStyles = 'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium tracking-wide transition-colors';
  
  const variants = {
    default: 'bg-neutral-800 text-neutral-200 border border-neutral-700',
    outline: 'bg-transparent text-neutral-400 border border-neutral-800',
    ghost: 'bg-neutral-900 text-neutral-400',
  };

  return (
    <span className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};
