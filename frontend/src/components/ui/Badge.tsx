import { cn } from '../../utils/cn';
export const Badge = ({ children, status, className }: { children: React.ReactNode, status?: string, className?: string }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'CONFIRMED': return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
      case 'CHECKED_IN': return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'CHECKED_OUT': return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
      case 'CANCELLED': return 'bg-red-500/20 text-red-400 border-red-500/50';
      default: return 'bg-brand-500/20 text-brand-400 border-brand-500/50';
    }
  };
  return <span className={cn('px-2.5 py-0.5 rounded-full text-xs font-medium border', getStatusColor(), className)}>{children}</span>;
};