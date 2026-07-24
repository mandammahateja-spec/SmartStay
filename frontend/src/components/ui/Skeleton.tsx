import { cn } from '../../utils/cn';
export const Skeleton = ({ className, variant = 'text' }: { className?: string, variant?: 'text'|'card'|'image'|'table-row' }) => {
  const variants = { text: 'h-4 w-3/4 rounded', card: 'h-64 rounded-xl', image: 'h-48 rounded-lg', 'table-row': 'h-12 w-full rounded' };
  return <div className={cn('animate-pulse bg-dark-800', variants[variant], className)} />;
};