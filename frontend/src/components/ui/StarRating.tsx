import { useState } from 'react';
import { cn } from '../../utils/cn';
export const StarRating = ({ value, onChange, readonly = false }: { value: number, onChange?: (val: number) => void, readonly?: boolean }) => {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map(star => (
        <button
          key={star}
          type="button"
          disabled={readonly}
          className={cn('text-2xl transition-colors', (hover || value) >= star ? 'text-brand-400' : 'text-dark-700', readonly && 'cursor-default')}
          onMouseEnter={() => !readonly && setHover(star)}
          onMouseLeave={() => !readonly && setHover(0)}
          onClick={() => !readonly && onChange?.(star)}
        >
          ★
        </button>
      ))}
    </div>
  );
};