import { useParams, Link } from 'react-router-dom';
import { useRoom, useRoomFeedback } from '../hooks/useRooms';
import { Star } from 'lucide-react';

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80';

export default function RoomDetail() {
  const { id } = useParams<{ id: string }>();
  const roomId = parseInt(id || '0', 10);
  
  const { data: room, isLoading: roomLoading } = useRoom(roomId);
  const { data: feedbackData, isLoading: feedbackLoading } = useRoomFeedback(roomId);

  if (roomLoading) {
    return <div className="max-w-6xl mx-auto px-4 py-16 text-center text-dark-300">Loading room details...</div>;
  }

  if (!room) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-red-400 mb-4">Room Not Found</h2>
        <Link to="/rooms" className="text-brand-400 underline">Back to All Rooms</Link>
      </div>
    );
  }

  const images = room.images && room.images.length > 0 && !room.images[0].startsWith('/uploads/rooms/')
    ? room.images
    : [DEFAULT_IMAGE];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Image Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 rounded-3xl overflow-hidden glass p-4 border border-white/10">
        <div className="md:col-span-2 h-96 rounded-2xl overflow-hidden bg-dark-900">
          <img
            src={images[0]}
            alt={`Room ${room.roomNumber}`}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            onError={(e) => { (e.target as HTMLImageElement).src = DEFAULT_IMAGE; }}
          />
        </div>
        <div className="flex flex-col gap-4">
          <div className="h-44 rounded-2xl overflow-hidden bg-dark-900">
            <img
              src={images[1] || images[0]}
              alt={`Room ${room.roomNumber}`}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              onError={(e) => { (e.target as HTMLImageElement).src = DEFAULT_IMAGE; }}
            />
          </div>
          <div className="h-44 rounded-2xl overflow-hidden bg-dark-900 relative">
            <img
              src={images[2] || images[0]}
              alt={`Room ${room.roomNumber}`}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              onError={(e) => { (e.target as HTMLImageElement).src = DEFAULT_IMAGE; }}
            />
          </div>
        </div>
      </div>

      {/* Room Details & Pricing Box */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <h1 className="text-4xl font-display font-bold text-white">Room {room.roomNumber}</h1>
              <span className="bg-teal-500/20 text-teal-400 border border-teal-500/30 px-3 py-1 rounded-full text-xs font-semibold">
                Available
              </span>
            </div>
            <p className="text-dark-300 text-sm">Capacity: {room.capacity} Guests</p>
          </div>

          <div className="flex gap-2 flex-wrap">
            {room.roomTypes?.map((t) => (
              <span key={t} className="px-3 py-1 bg-brand-500/10 text-brand-400 rounded-full text-xs font-semibold border border-brand-500/30">
                {t}
              </span>
            ))}
          </div>

          <div className="glass p-6 rounded-2xl border border-white/10 space-y-3">
            <h3 className="text-lg font-display font-semibold text-white">Description & Amenities</h3>
            <p className="text-dark-200 leading-relaxed">{room.description}</p>
          </div>

          {/* Guest Reviews Section */}
          <div className="glass p-6 rounded-2xl border border-white/10 space-y-4">
            <h3 className="text-xl font-display font-semibold text-white">Guest Reviews & Ratings</h3>
            {feedbackLoading ? (
              <p className="text-dark-400 text-sm">Loading reviews...</p>
            ) : !feedbackData || feedbackData.content.length === 0 ? (
              <p className="text-dark-400 text-sm">No reviews yet. Be the first guest to review this room after your stay!</p>
            ) : (
              <div className="space-y-4">
                {feedbackData.content.map((fb) => (
                  <div key={fb.id} className="p-4 bg-dark-900/60 rounded-xl border border-white/5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white text-sm">{fb.user?.name || 'Guest'}</span>
                      <div className="flex items-center space-x-1 text-amber-400">
                        {Array.from({ length: fb.rating }).map((_, i) => (
                          <Star key={i} size={14} fill="currentColor" />
                        ))}
                      </div>
                    </div>
                    <p className="text-dark-300 text-xs sm:text-sm">{fb.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Booking Card Box */}
        <div>
          <div className="glass p-8 rounded-3xl border border-brand-500/30 shadow-glow sticky top-24 space-y-6">
            <div className="border-b border-white/10 pb-6">
              <span className="text-3xl font-bold text-brand-400">₹{room.cost}</span>
              <span className="text-dark-400 text-sm"> / night</span>
            </div>

            <div className="space-y-3 text-sm text-dark-300">
              <div className="flex justify-between">
                <span>Free High-Speed Wi-Fi</span>
                <span className="text-emerald-400">✓ Included</span>
              </div>
              <div className="flex justify-between">
                <span>Air Conditioning</span>
                <span className="text-emerald-400">✓ Included</span>
              </div>
              <div className="flex justify-between">
                <span>Complimentary Breakfast</span>
                <span className="text-brand-400">Optional</span>
              </div>
            </div>

            <Link
              to={`/dashboard/book/${room.id}`}
              className="block w-full text-center bg-gradient-to-r from-brand-500 to-brand-400 hover:from-brand-600 hover:to-brand-500 text-dark-950 font-bold py-3.5 px-6 rounded-xl transition shadow-glow text-base"
            >
              Reserve Room Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}