import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useRoom } from '../hooks/useRooms';
import { useCreateBooking } from '../hooks/useBookings';
import { differenceInDays, format } from 'date-fns';
import { BookingCustomizations } from '../types';
import toast from 'react-hot-toast';

export default function BookRoom() {
  const { roomId: roomIdParam, id } = useParams<{ roomId?: string; id?: string }>();
  const navigate = useNavigate();
  const roomId = parseInt(roomIdParam || id || '0', 10);

  const { data: room, isLoading } = useRoom(roomId);
  const createBookingMutation = useCreateBooking();

  // Default to tomorrow 14:00 to 2 days later 11:00
  const defaultStart = new Date();
  defaultStart.setDate(defaultStart.getDate() + 1);
  defaultStart.setHours(14, 0, 0, 0);

  const defaultEnd = new Date();
  defaultEnd.setDate(defaultEnd.getDate() + 3);
  defaultEnd.setHours(11, 0, 0, 0);

  const [startDate, setStartDate] = useState(format(defaultStart, "yyyy-MM-dd'T'HH:mm"));
  const [endDate, setEndDate] = useState(format(defaultEnd, "yyyy-MM-dd'T'HH:mm"));
  const [phone, setPhone] = useState('+91 98765 43210');
  const [paymentMethod, setPaymentMethod] = useState('CREDIT_CARD');

  const [customizations, setCustomizations] = useState<BookingCustomizations>({
    extraBed: false,
    breakfast: true,
    airportPickup: false,
    lateCheckout: false,
    roomDecoration: false,
  });

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!startDate || !endDate || !phone) {
      toast.error('Please fill in all required fields.');
      return;
    }

    if (new Date(startDate) >= new Date(endDate)) {
      toast.error('Check-out time must be after Check-in time.');
      return;
    }

    // Format LocalDateTime string without timezone offset (e.g. 2026-08-01T14:00:00)
    const formattedStart = format(new Date(startDate), "yyyy-MM-dd'T'HH:mm:ss");
    const formattedEnd = format(new Date(endDate), "yyyy-MM-dd'T'HH:mm:ss");

    createBookingMutation.mutate(
      {
        roomId,
        startTime: formattedStart,
        endTime: formattedEnd,
        phoneNumber: phone,
        paymentMethod,
        customizations,
      },
      {
        onSuccess: () => {
          toast.success('Room booked successfully!');
          navigate('/dashboard/bookings');
        },
        onError: (err: any) => {
          const msg = err.response?.data?.message || err.message || 'Failed to complete room reservation';
          toast.error(msg);
        },
      }
    );
  };

  const days = startDate && endDate ? Math.max(1, differenceInDays(new Date(endDate), new Date(startDate))) : 1;
  const baseTotal = (room?.cost || 0) * days;
  const extraFees = (customizations.lateCheckout ? 1500 : 0) + (customizations.breakfast ? 1200 : 0);
  const total = baseTotal + extraFees;

  if (isLoading) {
    return <div className="p-12 text-center text-dark-300">Loading room details...</div>;
  }

  if (!room) {
    return <div className="p-12 text-center text-red-400">Room not found. Please select a valid room.</div>;
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <h1 className="text-3xl font-display font-bold text-white">Confirm Room Reservation</h1>

      <div className="glass p-8 rounded-3xl border border-white/10 space-y-6">
        <div className="flex justify-between items-center border-b border-white/10 pb-6">
          <div>
            <h2 className="text-2xl font-bold text-white font-display">Room {room.roomNumber}</h2>
            <p className="text-dark-400 text-sm mt-1">
              {room.roomTypes?.join(', ')} • Capacity: {room.capacity} Guests
            </p>
          </div>
          <div className="text-right">
            <span className="text-3xl font-bold text-brand-400">₹{room.cost}</span>
            <span className="text-dark-400 text-sm block">/ night</span>
          </div>
        </div>

        <form onSubmit={handleBook} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-dark-300 uppercase tracking-wider mb-2">
                Check-in Date & Time
              </label>
              <input
                type="datetime-local"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full bg-dark-900 border border-white/10 rounded-xl p-3.5 text-white focus:border-brand-400 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-dark-300 uppercase tracking-wider mb-2">
                Check-out Date & Time
              </label>
              <input
                type="datetime-local"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full bg-dark-900 border border-white/10 rounded-xl p-3.5 text-white focus:border-brand-400 focus:outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-dark-300 uppercase tracking-wider mb-2">
              Contact Phone Number
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full bg-dark-900 border border-white/10 rounded-xl p-3.5 text-white focus:border-brand-400 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-dark-300 uppercase tracking-wider mb-2">
              Payment Method
            </label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-full bg-dark-900 border border-white/10 rounded-xl p-3.5 text-white focus:border-brand-400 focus:outline-none"
            >
              <option value="CREDIT_CARD">Credit Card</option>
              <option value="DEBIT_CARD">Debit Card</option>
              <option value="UPI">UPI Payment</option>
              <option value="NET_BANKING">Net Banking</option>
              <option value="CASH">Pay at Hotel</option>
            </select>
          </div>

          <div className="space-y-3 pt-4 border-t border-white/10">
            <h3 className="text-xs font-bold text-dark-300 uppercase tracking-wider">Enhance Your Stay</h3>
            <label className="flex items-center space-x-3 text-white cursor-pointer p-2.5 rounded-xl hover:bg-white/5 transition">
              <input
                type="checkbox"
                checked={customizations.breakfast}
                onChange={(e) => setCustomizations({ ...customizations, breakfast: e.target.checked })}
                className="rounded bg-dark-900 border-white/20 text-brand-500 focus:ring-brand-400 w-4 h-4"
              />
              <span className="text-sm font-medium">Daily Gourmet Buffet Breakfast (+₹1,200)</span>
            </label>
            <label className="flex items-center space-x-3 text-white cursor-pointer p-2.5 rounded-xl hover:bg-white/5 transition">
              <input
                type="checkbox"
                checked={customizations.extraBed}
                onChange={(e) => setCustomizations({ ...customizations, extraBed: e.target.checked })}
                className="rounded bg-dark-900 border-white/20 text-brand-500 focus:ring-brand-400 w-4 h-4"
              />
              <span className="text-sm font-medium">Extra Rollaway Bed</span>
            </label>
            <label className="flex items-center space-x-3 text-white cursor-pointer p-2.5 rounded-xl hover:bg-white/5 transition">
              <input
                type="checkbox"
                checked={customizations.lateCheckout}
                onChange={(e) => setCustomizations({ ...customizations, lateCheckout: e.target.checked })}
                className="rounded bg-dark-900 border-white/20 text-brand-500 focus:ring-brand-400 w-4 h-4"
              />
              <span className="text-sm font-medium">Late Check-out (until 3:00 PM) (+₹1,500)</span>
            </label>
          </div>

          <div className="bg-dark-900/80 p-5 rounded-2xl space-y-3 text-sm text-dark-300 border border-white/5">
            <div className="flex justify-between">
              <span>Duration:</span>
              <span className="text-white font-medium">{days} night(s)</span>
            </div>
            <div className="flex justify-between text-lg font-bold text-white pt-3 border-t border-white/10">
              <span>Total Estimated Cost:</span>
              <span className="text-brand-400">₹{total}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={createBookingMutation.isPending}
            className="w-full bg-gradient-to-r from-brand-500 to-brand-400 hover:from-brand-600 hover:to-brand-500 text-dark-950 font-bold py-4 px-6 rounded-xl transition shadow-glow text-base disabled:opacity-50"
          >
            {createBookingMutation.isPending ? 'Reserving Your Room...' : 'Confirm & Reserve Now'}
          </button>
        </form>
      </div>
    </div>
  );
}