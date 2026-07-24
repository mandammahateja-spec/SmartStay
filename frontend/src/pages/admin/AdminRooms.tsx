import { useState } from 'react';
import { useRooms, useUpdateRoom, useDeleteRoom } from '../../hooks/useRooms';
import { roomsApi } from '../../api/rooms';
import { Room } from '../../types';
import { Plus, Eye, EyeOff, Trash2, CheckCircle, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminRooms() {
  const [showInactive, setShowInactive] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: pagedData, isLoading, refetch } = useRooms(0, 50, showInactive);
  const updateRoomMutation = useUpdateRoom();
  const deleteRoomMutation = useDeleteRoom();

  // New room form state
  const [roomNumber, setRoomNumber] = useState('');
  const [cost, setCost] = useState('3500');
  const [capacity, setCapacity] = useState('2');
  const [description, setDescription] = useState('');
  const [roomTypes, setRoomTypes] = useState<string[]>(['AC']);
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80');

  const rooms: Room[] = pagedData?.content || [];

  const handleToggleActive = (room: Room) => {
    updateRoomMutation.mutate(
      { id: room.id, data: { isActive: !room.isActive } },
      {
        onSuccess: () => {
          toast.success(`Room ${room.roomNumber} ${!room.isActive ? 'activated' : 'deactivated'}`);
          refetch();
        },
      }
    );
  };

  const handleSoftDelete = (id: number) => {
    if (window.confirm('Soft-delete this room? It will be marked as inactive.')) {
      deleteRoomMutation.mutate(id, {
        onSuccess: () => {
          toast.success('Room soft-deleted');
          refetch();
        },
      });
    }
  };

  const handleCreateRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        roomNumber,
        cost: parseFloat(cost),
        capacity: parseInt(capacity, 10),
        description,
        roomTypes,
        images: [imageUrl],
      };

      await roomsApi.create(payload as any);
      toast.success(`Room ${roomNumber} created successfully!`);
      setIsModalOpen(false);
      setRoomNumber('');
      setDescription('');
      refetch();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to create room');
    }
  };

  const toggleType = (type: string) => {
    if (roomTypes.includes(type)) {
      setRoomTypes(roomTypes.filter((t) => t !== type));
    } else {
      setRoomTypes([...roomTypes, type]);
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="text-4xl font-display font-bold text-white">Room Catalog Management</h1>
          <p className="text-dark-300 text-sm mt-1">Add, update, activate, or soft-delete hotel rooms.</p>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => setShowInactive(!showInactive)}
            className="glass px-4 py-2.5 rounded-xl text-xs font-semibold text-white flex items-center space-x-2 border border-white/10"
          >
            {showInactive ? <Eye size={16} /> : <EyeOff size={16} />}
            <span>{showInactive ? 'Showing All Rooms' : 'Showing Active Only'}</span>
          </button>

          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-brand-500 hover:bg-brand-400 text-dark-950 px-5 py-2.5 rounded-xl font-bold text-xs shadow-glow flex items-center space-x-1.5 transition"
          >
            <Plus size={16} />
            <span>Create New Room</span>
          </button>
        </div>
      </div>

      {/* Room Table */}
      <div className="glass p-8 rounded-3xl border border-white/10 space-y-6">
        {isLoading ? (
          <div className="py-12 text-center text-dark-400">Loading catalog...</div>
        ) : rooms.length === 0 ? (
          <div className="py-12 text-center text-dark-400">No rooms found in database.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 text-xs font-bold uppercase text-dark-400">
                <tr>
                  <th className="pb-3">Room #</th>
                  <th className="pb-3">Types</th>
                  <th className="pb-3">Capacity</th>
                  <th className="pb-3">Nightly Rate</th>
                  <th className="pb-3">Catalog Status</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {rooms.map((room) => (
                  <tr key={room.id} className="hover:bg-white/5 transition">
                    <td className="py-4 font-bold text-white text-base">Room {room.roomNumber}</td>
                    <td className="py-4">
                      <div className="flex gap-1.5 flex-wrap">
                        {room.roomTypes?.map((t) => (
                          <span key={t} className="px-2 py-0.5 text-[10px] font-bold bg-brand-500/10 text-brand-400 rounded-full border border-brand-500/20">
                            {t}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-4 text-dark-300">{room.capacity} Guests</td>
                    <td className="py-4 font-bold text-brand-400">₹{room.cost}</td>
                    <td className="py-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        room.isActive ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'
                      }`}>
                        {room.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="py-4 text-right">
                      <div className="flex justify-end space-x-2">
                        <button
                          onClick={() => handleToggleActive(room)}
                          className="p-2 glass rounded-lg text-dark-300 hover:text-white transition"
                          title={room.isActive ? 'Deactivate' : 'Activate'}
                        >
                          {room.isActive ? <CheckCircle size={16} className="text-emerald-400" /> : <AlertCircle size={16} className="text-amber-400" />}
                        </button>
                        <button
                          onClick={() => handleSoftDelete(room.id)}
                          className="p-2 glass rounded-lg text-red-400 hover:bg-red-500/20 transition"
                          title="Soft Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal: Create Room */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-950/80 backdrop-blur-md">
          <div className="glass max-w-xl w-full p-8 rounded-3xl border border-brand-500/40 shadow-glow space-y-6">
            <h3 className="text-2xl font-display font-bold text-white">Add New Room to Catalog</h3>

            <form onSubmit={handleCreateRoom} className="space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-dark-300 uppercase mb-1">Room Number</label>
                  <input
                    type="text"
                    value={roomNumber}
                    onChange={(e) => setRoomNumber(e.target.value)}
                    placeholder="e.g. 701"
                    className="w-full bg-dark-900 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-brand-400"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-dark-300 uppercase mb-1">Cost Per Night (₹)</label>
                  <input
                    type="number"
                    value={cost}
                    onChange={(e) => setCost(e.target.value)}
                    className="w-full bg-dark-900 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-brand-400"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-dark-300 uppercase mb-1">Capacity (Guests)</label>
                  <input
                    type="number"
                    value={capacity}
                    onChange={(e) => setCapacity(e.target.value)}
                    className="w-full bg-dark-900 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-brand-400"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-dark-300 uppercase mb-1">Photo Image URL</label>
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="w-full bg-dark-900 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-brand-400"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-dark-300 uppercase mb-2">Room Types / Tags</label>
                <div className="flex gap-2 flex-wrap">
                  {['AC', 'NON_AC', 'WITH_VENTILATION', 'TWO_BHK', 'THREE_BHK'].map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => toggleType(t)}
                      className={`px-3 py-1 rounded-xl text-xs font-bold border transition ${
                        roomTypes.includes(t)
                          ? 'bg-brand-500 text-dark-950 border-brand-400'
                          : 'bg-dark-900 text-dark-300 border-white/10'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-dark-300 uppercase mb-1">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  placeholder="Describe room amenities and features..."
                  className="w-full bg-dark-900 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-brand-400"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 glass rounded-xl text-sm font-semibold text-dark-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-brand-500 hover:bg-brand-400 text-dark-950 font-bold rounded-xl shadow-glow"
                >
                  Save & Publish Room
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}