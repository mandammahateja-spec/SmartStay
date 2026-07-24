import os

base_dir = r"C:\Users\User\.gemini\antigravity\scratch\smartstay\frontend"

files = {}

# Skeletons
files["src/components/ui/Skeleton.tsx"] = """import { cn } from '../../utils/cn';
export const Skeleton = ({ className, variant = 'text' }: { className?: string, variant?: 'text'|'card'|'image'|'table-row' }) => {
  const variants = { text: 'h-4 w-3/4 rounded', card: 'h-64 rounded-xl', image: 'h-48 rounded-lg', 'table-row': 'h-12 w-full rounded' };
  return <div className={cn('animate-pulse bg-dark-800', variants[variant], className)} />;
};"""

files["src/components/ui/EmptyState.tsx"] = """export const EmptyState = ({ icon, title, description }: { icon: string, title: string, description: string }) => (
  <div className="flex flex-col items-center justify-center p-8 text-center text-dark-300">
    <div className="text-4xl mb-4">{icon}</div>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p>{description}</p>
  </div>
);"""

files["src/components/ui/StarRating.tsx"] = """import { useState } from 'react';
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
};"""

files["src/components/ui/Pagination.tsx"] = """export const Pagination = ({ currentPage, totalPages, onPageChange }: { currentPage: number, totalPages: number, onPageChange: (p: number) => void }) => (
  <div className="flex gap-2 justify-center mt-8">
    <button disabled={currentPage <= 1} onClick={() => onPageChange(currentPage - 1)} className="px-3 py-1 rounded bg-dark-800 disabled:opacity-50 text-dark-200">Prev</button>
    <span className="px-3 py-1 text-dark-200">Page {currentPage} of {totalPages}</span>
    <button disabled={currentPage >= totalPages} onClick={() => onPageChange(currentPage + 1)} className="px-3 py-1 rounded bg-dark-800 disabled:opacity-50 text-dark-200">Next</button>
  </div>
);"""

files["src/components/ui/LoadingSpinner.tsx"] = """import { Loader2 } from 'lucide-react';
export const LoadingSpinner = () => (
  <div className="flex items-center justify-center p-8">
    <Loader2 className="w-8 h-8 text-brand-400 animate-spin" />
  </div>
);"""

files["src/components/ChatWidget.tsx"] = """import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} className="absolute bottom-16 right-0 w-80 h-96 glass-card rounded-xl shadow-elevated flex flex-col overflow-hidden">
            <div className="bg-brand-500/20 p-4 border-b border-brand-500/30 flex justify-between items-center">
              <h3 className="font-bold text-brand-400">SmartStay AI</h3>
              <button onClick={() => setIsOpen(false)} className="text-dark-300 hover:text-white">✕</button>
            </div>
            <div className="flex-1 p-4 overflow-auto">
              <div className="bg-dark-800 p-3 rounded-lg rounded-tl-none inline-block max-w-[80%] text-sm text-dark-100">Hi! How can I help you?</div>
            </div>
            <div className="p-3 border-t border-white/5 flex gap-2">
              <input type="text" className="flex-1 bg-dark-900 rounded p-2 text-sm focus:outline-none" placeholder="Type a message..." />
              <button className="bg-brand-500 text-dark-950 px-3 rounded text-sm font-bold">Send</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button onClick={() => setIsOpen(!isOpen)} className="w-14 h-14 bg-brand-500 rounded-full shadow-glow flex items-center justify-center text-2xl hover:scale-105 transition-transform text-dark-950">
        💬
      </button>
    </div>
  );
}"""

files["src/components/RoomCard.tsx"] = """import { Link } from 'react-router-dom';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Room } from '../types';
export const RoomCard = ({ room }: { room: Room }) => (
  <Card className="flex flex-col group hover:-translate-y-1 transition-all">
    <div className="h-48 bg-dark-800 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
      {room.images?.[0] ? <img src={room.images[0]} alt="Room" className="w-full h-full object-cover group-hover:scale-105 transition-transform" /> : <div className="text-dark-500">No Image</div>}
    </div>
    <h3 className="text-xl font-bold mb-2">Room {room.roomNumber}</h3>
    <div className="flex gap-2 mb-4 flex-wrap">
      {room.roomTypes.map(type => <span key={type} className="px-2 py-1 text-xs bg-dark-800 rounded-full text-brand-400">{type}</span>)}
    </div>
    <div className="mt-auto flex items-center justify-between">
      <span className="text-xl font-bold">${room.cost}<span className="text-sm text-dark-400 font-normal">/night</span></span>
      <Link to={`/rooms/${room.id}`}><Button size="sm">View</Button></Link>
    </div>
  </Card>
);"""

files["src/components/BookingCard.tsx"] = """import { Booking } from '../types';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
export const BookingCard = ({ booking, onCancel }: { booking: Booking, onCancel?: () => void }) => (
  <Card className="flex justify-between items-center">
    <div>
      <h3 className="text-lg font-bold mb-1">Room {booking.room.roomNumber}</h3>
      <p className="text-dark-300 text-sm">{new Date(booking.startTime).toLocaleDateString()} - {new Date(booking.endTime).toLocaleDateString()}</p>
    </div>
    <div className="flex flex-col items-end gap-2">
      <Badge status={booking.status}>{booking.status}</Badge>
      {booking.status === 'CONFIRMED' && onCancel && <Button variant="danger" size="sm" onClick={onCancel}>Cancel</Button>}
    </div>
  </Card>
);"""

files["src/components/FeedbackForm.tsx"] = """import { useState } from 'react';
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
};"""

# API mocks
files["src/api/auth.ts"] = "export const authApi = {};"
files["src/api/rooms.ts"] = "export const roomsApi = {};"
files["src/api/bookings.ts"] = "export const bookingsApi = {};"
files["src/api/feedback.ts"] = "export const feedbackApi = {};"
files["src/api/ai.ts"] = "export const aiApi = {};"

# Hooks mocks
files["src/hooks/useAuth.ts"] = "export const useAuth = () => {};"
files["src/hooks/useRooms.ts"] = "export const useRooms = () => ({ data: undefined, isLoading: false });"
files["src/hooks/useBookings.ts"] = "export const useBookings = () => ({ data: undefined, isLoading: false });"
files["src/hooks/useFeedback.ts"] = "export const useFeedback = () => ({ data: undefined, isLoading: false });"
files["src/hooks/useChat.ts"] = "export const useChat = () => ({ messages: [], sendMessage: () => {} });"

for path, content in files.items():
    full_path = os.path.join(base_dir, path)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, "w", encoding="utf-8") as f:
        f.write(content)
print("Additional files generated successfully.")
