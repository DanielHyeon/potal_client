import { ReactNode } from 'react';
import { Card } from './ui/card';

interface ResponsiveCardProps {
  children: ReactNode;
  className?: string;
  padding?: 'sm' | 'md' | 'lg';
  fullHeight?: boolean;
}

export function ResponsiveCard({ 
  children, 
  className = '', 
  padding = 'md',
  fullHeight = false 
}: ResponsiveCardProps) {
  const paddingClasses = {
    sm: 'p-3 sm:p-4',
    md: 'p-4 sm:p-6',
    lg: 'p-6 sm:p-8'
  };

  return (
    <Card className={`
      bg-card border-card-border shadow-soft 
      rounded-lg sm:rounded-xl
      transition-all duration-300 ease-out
      hover:shadow-soft-hover hover:border-opacity-60
      animate-fade-in
      ${fullHeight ? 'h-full' : ''}
      ${paddingClasses[padding]}
      ${className}
    `}>
      {children}
    </Card>
  );
}