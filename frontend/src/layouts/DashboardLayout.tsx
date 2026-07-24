import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import ChatWidget from '../components/ChatWidget';

export default function DashboardLayout() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <aside className="w-full md:w-64 glass border-r-0 md:border-r border-b md:border-b-0 border-white/5 p-6 flex flex-col">
        <Link to="/" className="text-2xl font-display font-bold gradient-text mb-8 hidden md:block">SmartStay</Link>
        <nav className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible">
          <Link to="/dashboard" className="text-dark-200 hover:text-brand-400 text-sm font-medium">Overview</Link>
          <Link to="/dashboard/bookings" className="text-dark-200 hover:text-brand-400 text-sm font-medium">My Bookings</Link>
          <Link to="/rooms" className="text-dark-200 hover:text-brand-400 text-sm font-medium">Book a Room</Link>
        </nav>
        <div className="mt-auto hidden md:block pt-8 border-t border-white/5">
          <p className="text-sm font-semibold text-white mb-2">{user?.name}</p>
          <button onClick={() => { logout(); navigate('/'); }} className="text-red-400 text-sm hover:text-red-300">Logout</button>
        </div>
      </aside>
      <main className="flex-1 p-6 md:p-10 overflow-auto"><Outlet /></main>
      
      {/* Floating AI Chatbot Concierge */}
      <ChatWidget />
    </div>
  );
}