import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRooms } from '../hooks/useRooms';
import { RoomCard } from '../components/RoomCard';
import { Room } from '../types';
import { Sparkles, SlidersHorizontal } from 'lucide-react';

export default function Rooms() {
  const [page, setPage] = useState(0);
  const [selectedType, setSelectedType] = useState<string>('ALL');

  const { data: pagedData, isLoading, isError } = useRooms(page, 12, false);
  const rooms: Room[] = pagedData?.content || [];

  const filteredRooms = rooms.filter((r) => {
    if (selectedType === 'ALL') return true;
    return r.roomTypes?.includes(selectedType);
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header & Category Filter Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-white/10 pb-8"
      >
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-brand-400 uppercase tracking-widest mb-1">
            <Sparkles size={14} />
            <span>Luxury Stay Accommodations</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white">Explore All Rooms & Suites</h1>
          <p className="text-dark-300 text-sm mt-1">Select from our 11 luxury suites, penthouses, and executive rooms.</p>
        </div>

        {/* Filter buttons */}
        <div className="flex items-center gap-2 flex-wrap bg-dark-900/80 p-2 rounded-2xl border border-white/10 shadow-lg">
          <div className="flex items-center space-x-1.5 px-3 py-1 text-xs text-dark-400 font-semibold border-r border-white/10 mr-1">
            <SlidersHorizontal size={14} />
            <span>Filter</span>
          </div>

          {['ALL', 'AC', 'NON_AC', 'TWO_BHK', 'THREE_BHK'].map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
                selectedType === type
                  ? 'bg-gradient-to-r from-brand-500 to-brand-400 text-dark-950 shadow-glow scale-105'
                  : 'text-dark-300 hover:text-white hover:bg-white/5'
              }`}
            >
              {type === 'ALL' ? 'All Accommodations' : type.replace('_', ' ')}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Room Grid with Scroll Reveal */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="glass rounded-3xl h-96 animate-pulse p-6 flex flex-col justify-between" />
          ))}
        </div>
      ) : isError ? (
        <div className="glass p-12 text-center rounded-3xl border border-red-500/30">
          <p className="text-red-400 text-lg font-medium">Failed to load rooms. Please ensure the backend server is active.</p>
        </div>
      ) : filteredRooms.length === 0 ? (
        <div className="glass p-12 text-center rounded-3xl space-y-4">
          <p className="text-dark-300 text-lg">No rooms match the selected category filter.</p>
          <button
            onClick={() => setSelectedType('ALL')}
            className="text-brand-400 font-semibold underline text-sm"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRooms.map((room, idx) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
            >
              <RoomCard room={room} />
            </motion.div>
          ))}
        </div>
      )}

      {/* Pagination controls */}
      {pagedData && pagedData.totalPages > 1 && (
        <div className="flex justify-center items-center space-x-4 pt-10 border-t border-white/10">
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="px-5 py-2.5 glass rounded-xl text-sm font-semibold text-white disabled:opacity-40 hover:bg-white/10 transition"
          >
            Previous Page
          </button>
          <span className="text-dark-300 text-sm font-medium">
            Page {page + 1} of {pagedData.totalPages}
          </span>
          <button
            onClick={() => setPage((p) => p + 1)}
            disabled={pagedData.isLast}
            className="px-5 py-2.5 glass rounded-xl text-sm font-semibold text-white disabled:opacity-40 hover:bg-white/10 transition"
          >
            Next Page
          </button>
        </div>
      )}
    </div>
  );
}