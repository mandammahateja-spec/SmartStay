import { Booking } from '../types';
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
);