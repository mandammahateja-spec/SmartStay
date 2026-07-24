import { useState } from 'react';
import { Button } from './ui/Button';
import { StarRating } from './ui/StarRating';
export const FeedbackForm = ({ onSubmit }: { onSubmit: (rating: number, comment: string) => void }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  return (
    <div className="space-y-4">
      <StarRating value={rating} onChange={setRating} />
      <textarea className="w-full bg-dark-900 border border-dark-700 rounded-md p-3 text-white focus:border-brand-500 outline-none" rows={4} placeholder="Leave your comment..." value={comment} onChange={e => setComment(e.target.value)} />
      <Button onClick={() => onSubmit(rating, comment)} disabled={!rating || !comment}>Submit Review</Button>
    </div>
  );
};