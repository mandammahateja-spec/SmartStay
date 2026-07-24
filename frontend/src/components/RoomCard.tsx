import { Link } from 'react-router-dom';
import { Card } from './ui/Card';
import { Room } from '../types';

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80';

export const RoomCard = ({ room }: { room: Room }) => {
  const imageUrl = room.images?.[0] && !room.images[0].startsWith('/uploads/rooms/') 
    ? room.images[0] 
    : DEFAULT_IMAGE;

  return (
    <Card className="flex flex-col group hover:-translate-y-2 transition-all duration-300 overflow-hidden glass border border-white/10 hover:border-brand-500/40 hover:shadow-glow">
      <div className="relative h-56 bg-dark-900 overflow-hidden">
        <img
          src={imageUrl}
          alt={`Room ${room.roomNumber}`}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src = DEFAULT_IMAGE;
          }}
        />
        <div className="absolute top-3 right-3 bg-dark-950/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-brand-400 border border-brand-400/30">
          Capacity: {room.capacity} Guests
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-xl font-display font-bold text-white group-hover:text-brand-400 transition-colors">
              Room {room.roomNumber}
            </h3>
          </div>

          <div className="flex gap-2 mb-3 flex-wrap">
            {room.roomTypes?.map((type) => (
              <span
                key={type}
                className="px-2.5 py-0.5 text-xs font-medium bg-brand-500/10 text-brand-400 rounded-full border border-brand-500/20"
              >
                {type}
              </span>
            ))}
          </div>

          <p className="text-dark-300 text-sm line-clamp-2 leading-relaxed">
            {room.description || 'Luxury accommodation with modern amenities and premium comfort.'}
          </p>
        </div>

        <div className="pt-4 border-t border-white/10 flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-white">₹{room.cost}</span>
            <span className="text-xs text-dark-400 block font-normal">per night</span>
          </div>

          <Link
            to={`/rooms/${room.id}`}
            className="bg-gradient-to-r from-brand-500 to-brand-400 hover:from-brand-600 hover:to-brand-500 text-dark-950 px-5 py-2.5 rounded-xl font-bold text-sm transition shadow-glow"
          >
            View Details
          </Link>
        </div>
      </div>
    </Card>
  );
};