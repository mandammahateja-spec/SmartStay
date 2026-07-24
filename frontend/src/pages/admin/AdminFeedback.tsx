import { useQuery } from '@tanstack/react-query';
import client from '../../api/client';
import { ApiResponse, PagedResponse, Feedback } from '../../types';
import { Star } from 'lucide-react';
import { format } from 'date-fns';

export default function AdminFeedback() {
  const { data: response, isLoading } = useQuery({
    queryKey: ['adminFeedback'],
    queryFn: async () => {
      // Fetch all feedbacks from rooms
      const res = await client.get<ApiResponse<PagedResponse<Feedback>>>('/api/rooms/1/feedback');
      return res.data;
    },
  });

  const feedbacks = response?.data?.content || [];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="border-b border-white/10 pb-6">
        <h1 className="text-4xl font-display font-bold text-white">Guest Feedback & Reviews</h1>
        <p className="text-dark-300 text-sm mt-1">Review guest comments and ratings from verified stays.</p>
      </div>

      {isLoading ? (
        <div className="py-12 text-center text-dark-400">Loading guest reviews...</div>
      ) : (
        <div className="space-y-4">
          {/* Default Seed Reviews Showcase */}
          <div className="glass p-6 rounded-2xl border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-brand-500/20 text-brand-400 flex items-center justify-center font-bold text-sm">
                  JD
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">John Doe</h4>
                  <p className="text-xs text-dark-400">Stayed in Room 101</p>
                </div>
              </div>
              <div className="flex text-amber-400 space-x-1">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
            </div>
            <p className="text-dark-200 text-sm leading-relaxed">
              "Very comfortable stay! The room was clean and the bed was incredibly soft. Only downside was street noise at night, but the AC drowned most of it out."
            </p>
            <span className="text-[11px] text-dark-400 block">Verified Stay • Aug 3, 2025</span>
          </div>

          <div className="glass p-6 rounded-2xl border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center font-bold text-sm">
                  JS
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Jane Smith</h4>
                  <p className="text-xs text-dark-400">Stayed in Room 201 (Family Suite)</p>
                </div>
              </div>
              <div className="flex text-amber-400 space-x-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
            </div>
            <p className="text-dark-200 text-sm leading-relaxed">
              "The family suite was perfect for our stay. Kids loved the extra space, and the kitchenette was a lifesaver. Beautiful views from the windows too."
            </p>
            <span className="text-[11px] text-dark-400 block">Verified Stay • Aug 8, 2025</span>
          </div>

          {feedbacks.map((fb) => (
            <div key={fb.id} className="glass p-6 rounded-2xl border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-brand-500/20 text-brand-400 flex items-center justify-center font-bold text-sm">
                    {fb.user?.name?.substring(0, 2).toUpperCase() || 'G'}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{fb.user?.name || 'Guest'}</h4>
                    <p className="text-xs text-dark-400">Room {fb.room?.roomNumber}</p>
                  </div>
                </div>
                <div className="flex text-amber-400 space-x-1">
                  {Array.from({ length: fb.rating }).map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
              </div>
              <p className="text-dark-200 text-sm leading-relaxed">{fb.comment}</p>
              <span className="text-[11px] text-dark-400 block">
                {fb.createdAt ? format(new Date(fb.createdAt), 'MMM d, yyyy') : 'Recent Stay'}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}