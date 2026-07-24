import { useState } from 'react';
import { useBookings, useUpdateBookingStatus, useCancelBooking } from '../../hooks/useBookings';
import { Booking } from '../../types';
import { format } from 'date-fns';
import { CheckCircle, LogOut, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminBookings() {
  const [selectedStatus, setSelectedStatus] = useState<string>('');
  const { data: bookingsData, isLoading, refetch } = useBookings(0, selectedStatus || undefined);
  const updateStatusMutation = useUpdateBookingStatus();
  const cancelBookingMutation = useCancelBooking();

  const bookings: Booking[] = bookingsData?.content || [];

  const handleUpdateStatus = (id: number, status: string) => {
    updateStatusMutation.mutate(
      { id, status },
      {
        onSuccess: () => {
          toast.success(`Booking status updated to ${status}`);
          refetch();
        },
        onError: (err: any) => {
          toast.error(err.response?.data?.message || 'Failed to update booking status');
        },
      }
    );
  };

  const handleCancelBooking = (id: number) => {
    if (window.confirm('Cancel this reservation as Admin?')) {
      cancelBookingMutation.mutate(id, {
        onSuccess: () => {
          toast.success('Reservation cancelled');
          refetch();
        },
      });
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="text-4xl font-display font-bold text-white">All Reservations Management</h1>
          <p className="text-dark-300 text-sm mt-1">Review guest bookings, process check-ins, and manage stay statuses.</p>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex gap-2 flex-wrap bg-dark-900/80 p-1.5 rounded-2xl border border-white/10">
          {[
            { label: 'All Stays', val: '' },
            { label: 'Confirmed', val: 'CONFIRMED' },
            { label: 'Checked In', val: 'CHECKED_IN' },
            { label: 'Checked Out', val: 'CHECKED_OUT' },
            { label: 'Cancelled', val: 'CANCELLED' },
          ].map((tab) => (
            <button
              key={tab.val}
              onClick={() => setSelectedStatus(tab.val)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                selectedStatus === tab.val
                  ? 'bg-brand-500 text-dark-950 shadow-glow'
                  : 'text-dark-300 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bookings Table */}
      <div className="glass p-8 rounded-3xl border border-white/10 space-y-6">
        {isLoading ? (
          <div className="py-12 text-center text-dark-400">Loading reservations...</div>
        ) : bookings.length === 0 ? (
          <div className="py-12 text-center text-dark-400">No reservations found matching the selected filter.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 text-xs font-bold uppercase text-dark-400">
                <tr>
                  <th className="pb-3">ID</th>
                  <th className="pb-3">Room</th>
                  <th className="pb-3">Guest Email</th>
                  <th className="pb-3">Check-in / Check-out</th>
                  <th className="pb-3">Phone</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3">Total (₹)</th>
                  <th className="pb-3 text-right">Admin Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-white/5 transition">
                    <td className="py-4 text-xs font-mono text-dark-400">#{b.id}</td>
                    <td className="py-4 font-bold text-white">Room {b.room?.roomNumber}</td>
                    <td className="py-4 text-dark-300">{b.user?.email || 'Guest'}</td>
                    <td className="py-4 text-dark-300 text-xs">
                      {format(new Date(b.startTime), 'MMM d, HH:mm')} → {format(new Date(b.endTime), 'MMM d, HH:mm')}
                    </td>
                    <td className="py-4 text-dark-400 text-xs">{b.phoneNumber}</td>
                    <td className="py-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        b.status === 'CONFIRMED' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                        b.status === 'CHECKED_IN' ? 'bg-teal-500/20 text-teal-400 border border-teal-500/30' :
                        b.status === 'CHECKED_OUT' ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' :
                        'bg-red-500/20 text-red-400 border border-red-500/30'
                      }`}>
                        {b.status}
                      </span>
                    </td>
                    <td className="py-4 font-bold text-brand-400">₹{b.totalCost}</td>
                    <td className="py-4 text-right">
                      <div className="flex justify-end space-x-2">
                        {b.status === 'CONFIRMED' && (
                          <button
                            onClick={() => handleUpdateStatus(b.id, 'CHECKED_IN')}
                            className="px-3 py-1 bg-teal-500/10 hover:bg-teal-500/20 text-teal-400 border border-teal-500/30 rounded-lg text-xs font-bold transition flex items-center space-x-1"
                            title="Process Guest Check-In"
                          >
                            <CheckCircle size={14} />
                            <span>Check In</span>
                          </button>
                        )}
                        {b.status === 'CHECKED_IN' && (
                          <button
                            onClick={() => handleUpdateStatus(b.id, 'CHECKED_OUT')}
                            className="px-3 py-1 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 border border-purple-500/30 rounded-lg text-xs font-bold transition flex items-center space-x-1"
                            title="Process Guest Check-Out"
                          >
                            <LogOut size={14} />
                            <span>Check Out</span>
                          </button>
                        )}
                        {b.status !== 'CANCELLED' && b.status !== 'CHECKED_OUT' && (
                          <button
                            onClick={() => handleCancelBooking(b.id)}
                            className="p-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 rounded-lg transition"
                            title="Cancel Reservation"
                          >
                            <XCircle size={16} />
                          </button>
                        )}
                      </div>
                    </td>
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