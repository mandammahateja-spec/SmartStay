import { Link } from 'react-router-dom';
import { useRooms } from '../../hooks/useRooms';
import { useBookings } from '../../hooks/useBookings';
import { BedDouble, CalendarCheck, DollarSign, Bot, ArrowUpRight, Plus } from 'lucide-react';
import { format } from 'date-fns';

export default function AdminDashboard() {
  const { data: roomsData, isLoading: roomsLoading } = useRooms(0, 100, true);
  const { data: bookingsData, isLoading: bookingsLoading } = useBookings(0);

  const rooms = roomsData?.content || [];
  const bookings = bookingsData?.content || [];

  const totalRooms = rooms.length;
  const activeRooms = rooms.filter((r) => r.isActive).length;
  const totalBookings = bookings.length;
  const totalRevenue = bookings.reduce((sum, b) => sum + (b.totalCost || 0), 0);

  return (
    <div className="space-y-10 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="text-4xl font-display font-bold text-white">System Dashboard</h1>
          <p className="text-dark-300 text-sm mt-1">Overview of SmartStay hotel operations, revenue, and reservations.</p>
        </div>

        <div className="flex gap-3">
          <Link
            to="/admin/rooms"
            className="bg-brand-500 hover:bg-brand-400 text-dark-950 px-4 py-2.5 rounded-xl font-bold text-xs shadow-glow flex items-center space-x-1.5 transition"
          >
            <Plus size={16} />
            <span>Add New Room</span>
          </Link>
          <Link
            to="/admin/ai-insights"
            className="glass hover:bg-white/10 text-white px-4 py-2.5 rounded-xl font-semibold text-xs border border-white/10 flex items-center space-x-1.5 transition"
          >
            <Bot size={16} className="text-brand-400" />
            <span>AI Analytics</span>
          </Link>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass p-6 rounded-2xl border border-white/10 space-y-2">
          <div className="flex justify-between items-center text-dark-400">
            <span className="text-xs font-bold uppercase tracking-wider">Total Rooms</span>
            <BedDouble size={20} className="text-brand-400" />
          </div>
          <div className="text-3xl font-display font-bold text-white">{roomsLoading ? '...' : totalRooms}</div>
          <div className="text-xs text-emerald-400">{activeRooms} active in catalog</div>
        </div>

        <div className="glass p-6 rounded-2xl border border-white/10 space-y-2">
          <div className="flex justify-between items-center text-dark-400">
            <span className="text-xs font-bold uppercase tracking-wider">Reservations</span>
            <CalendarCheck size={20} className="text-teal-400" />
          </div>
          <div className="text-3xl font-display font-bold text-white">{bookingsLoading ? '...' : totalBookings}</div>
          <div className="text-xs text-teal-400">Recorded bookings</div>
        </div>

        <div className="glass p-6 rounded-2xl border border-white/10 space-y-2">
          <div className="flex justify-between items-center text-dark-400">
            <span className="text-xs font-bold uppercase tracking-wider">Total Revenue</span>
            <DollarSign size={20} className="text-emerald-400" />
          </div>
          <div className="text-3xl font-display font-bold text-brand-400">₹{totalRevenue.toLocaleString()}</div>
          <div className="text-xs text-dark-400">Generated from reservations</div>
        </div>

        <div className="glass p-6 rounded-2xl border border-brand-500/30 space-y-2 shadow-glow">
          <div className="flex justify-between items-center text-dark-400">
            <span className="text-xs font-bold uppercase tracking-wider">AI Health</span>
            <Bot size={20} className="text-brand-400" />
          </div>
          <div className="text-3xl font-display font-bold text-emerald-400">Active</div>
          <div className="text-xs text-dark-300">Gemini 1.5 Flash Connected</div>
        </div>
      </div>

      {/* Recent Reservations Table */}
      <div className="glass p-8 rounded-3xl border border-white/10 space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-display font-bold text-white">Recent Guest Reservations</h2>
            <p className="text-dark-300 text-xs mt-1">Live booking data from the database.</p>
          </div>
          <Link to="/admin/bookings" className="text-brand-400 hover:text-brand-300 text-xs font-semibold flex items-center space-x-1">
            <span>View All Reservations</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>

        {bookingsLoading ? (
          <div className="py-8 text-center text-dark-400 text-sm">Loading reservation records...</div>
        ) : bookings.length === 0 ? (
          <div className="py-8 text-center text-dark-400 text-sm">No bookings recorded yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 text-xs font-bold uppercase text-dark-400">
                <tr>
                  <th className="pb-3">Room</th>
                  <th className="pb-3">Guest Email</th>
                  <th className="pb-3">Check-in / Check-out</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3 text-right">Total Cost</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {bookings.slice(0, 5).map((b) => (
                  <tr key={b.id} className="hover:bg-white/5 transition">
                    <td className="py-4 font-bold text-white">Room {b.room?.roomNumber}</td>
                    <td className="py-4 text-dark-300">{b.user?.email || 'Guest'}</td>
                    <td className="py-4 text-dark-300 text-xs">
                      {format(new Date(b.startTime), 'MMM d, HH:mm')} → {format(new Date(b.endTime), 'MMM d, HH:mm')}
                    </td>
                    <td className="py-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        b.status === 'CONFIRMED' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                        b.status === 'CHECKED_IN' ? 'bg-teal-500/20 text-teal-400 border border-teal-500/30' :
                        b.status === 'CANCELLED' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                        'bg-dark-700 text-dark-300'
                      }`}>
                        {b.status}
                      </span>
                    </td>
                    <td className="py-4 text-right font-bold text-brand-400">₹{b.totalCost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}