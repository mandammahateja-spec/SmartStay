import { useState } from 'react';
import { useBookings, useCancelBooking } from '../hooks/useBookings';
import { format } from 'date-fns';
import { Booking } from '../types';

export default function MyBookings() {
  const [statusFilter, setStatusFilter] = useState<string>('');
  const { data: bookingsData, isLoading } = useBookings(0, statusFilter || undefined);
  const cancelMutation = useCancelBooking();

  const handleCancel = (id: number) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      cancelMutation.mutate(id);
    }
  };

  const renderBookingCard = (booking: Booking) => (
    <div key={booking.id} className="glass rounded-2xl overflow-hidden mb-4 p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <div className="flex items-center space-x-3">
          <h3 className="text-lg font-bold text-white font-display">Room {booking.room?.roomNumber || ''}</h3>
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium uppercase
            ${booking.status === 'CONFIRMED' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
              booking.status === 'CHECKED_IN' ? 'bg-teal-500/20 text-teal-400 border border-teal-500/30' :
              booking.status === 'CANCELLED' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
              'bg-dark-700 text-dark-300'}`}>
            {booking.status}
          </span>
        </div>
        <p className="text-sm text-dark-300 mt-2">
          {format(new Date(booking.startTime), 'MMM d, yyyy HH:mm')} — {format(new Date(booking.endTime), 'MMM d, yyyy HH:mm')}
        </p>
        {booking.room?.roomTypes && (
          <p className="text-xs text-dark-400 mt-1">Types: {booking.room.roomTypes.join(', ')}</p>
        )}
      </div>

      <div className="flex items-center space-x-6 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-4 sm:pt-0 border-white/10">
        <div className="text-left sm:text-right">
          <span className="text-xl font-bold text-brand-400">₹{booking.totalCost}</span>
          <span className="block text-xs text-dark-400">{booking.durationHours} hours</span>
        </div>

        {booking.status === 'CONFIRMED' && (
          <button
            onClick={() => handleCancel(booking.id)}
            disabled={cancelMutation.isPending}
            className="px-4 py-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/30 rounded-xl text-sm font-medium transition"
          >
            Cancel Stay
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-white">My Reservations</h1>
          <p className="text-dark-300 text-sm mt-1">Manage all your past and upcoming hotel stays.</p>
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-dark-900 border border-white/10 rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:border-brand-400"
        >
          <option value="">All Statuses</option>
          <option value="CONFIRMED">Confirmed</option>
          <option value="CHECKED_IN">Checked In</option>
          <option value="CHECKED_OUT">Checked Out</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-dark-400">Loading your reservations...</div>
      ) : !bookingsData || bookingsData.content.length === 0 ? (
        <div className="glass p-12 text-center rounded-2xl">
          <p className="text-dark-300 text-lg">No reservations found.</p>
        </div>
      ) : (
        <div>
          {bookingsData.content.map(renderBookingCard)}
        </div>
      )}
    </div>
  );
}