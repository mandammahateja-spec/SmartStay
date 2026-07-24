import React from 'react';
import { cn } from '../../utils/cn';
export const Card = ({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('glass-card rounded-xl p-6 shadow-card', className)} {...props}>{children}</div>
);