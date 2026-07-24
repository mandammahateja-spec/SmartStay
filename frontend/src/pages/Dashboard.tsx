import { useAuthStore } from '../store/authStore';
import { useBookings } from '../hooks/useBookings';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';

export default function Dashboard() {
  const user = useAuthStore(s => s.user);
  const { data: bookingsData, isLoading } = useBookings(0);

  const upcomingBookings = bookingsData?.content.filter(b => b.status === 'CONFIRMED' || b.status === 'CHECKED_IN') || [];
  const pastBookings = bookingsData?.content.filter(b => b.status === 'CHECKED_OUT') || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-white">Welcome back, {user?.name || 'Guest'}!</h1>
        <p className="mt-2 text-dark-300">Here is an overview of your SmartStay activity.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="glass p-6 rounded-2xl">
          <h3 className="text-xs font-semibold text-dark-400 uppercase tracking-wider">Upcoming Stays</h3>
          <p className="mt-2 text-3xl font-bold text-brand-400">{isLoading ? '-' : upcomingBookings.length}</p>
        </div>
        <div className="glass p-6 rounded-2xl">
          <h3 className="text-xs font-semibold text-dark-400 uppercase tracking-wider">Past Stays</h3>
          <p className="mt-2 text-3xl font-bold text-teal-400">{isLoading ? '-' : pastBookings.length}</p>
        </div>
        <div className="glass p-6 rounded-2xl">
          <h3 className="text-xs font-semibold text-dark-400 uppercase tracking-wider">Total Bookings</h3>
          <p className="mt-2 text-3xl font-bold text-white">{isLoading ? '-' : (bookingsData?.totalElements || 0)}</p>
        </div>
      </div>

      <div className="glass p-6 rounded-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-display font-semibold text-white">Recent Reservations</h2>
          <Link to="/dashboard/bookings" className="text-brand-400 hover:text-brand-300 text-sm font-medium">View All</Link>
        </div>

        {isLoading ? (
          <div className="text-dark-400 py-4 text-center">Loading reservations...</div>
        ) : upcomingBookings.length === 0 ? (
          <div className="text-dark-400 py-6 text-center">
            No upcoming bookings. <Link to="/rooms" className="text-brand-400 underline">Explore rooms</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {upcomingBookings.slice(0, 3).map((b) => (
              <div key={b.id} className="flex justify-between items-center p-4 bg-dark-900/60 rounded-xl border border-white/5">
                <div>
                  <h4 className="font-semibold text-white">Room {b.room.roomNumber}</h4>
                  <p className="text-xs text-dark-400 mt-1">
                    {format(new Date(b.startTime), 'MMM d, yyyy')} — {format(new Date(b.endTime), 'MMM d, yyyy')}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-brand-400 font-bold">₹{b.totalCost}</span>
                  <span className="block text-xs text-teal-400 font-medium uppercase mt-1">{b.status}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}