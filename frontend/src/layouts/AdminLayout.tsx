import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import ChatWidget from '../components/ChatWidget';
import { LayoutDashboard, BedDouble, CalendarCheck, MessageSquare, Bot, LogOut, Shield, Hotel, Home } from 'lucide-react';

export default function AdminLayout() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { label: 'Manage Rooms', path: '/admin/rooms', icon: BedDouble },
    { label: 'Reservations', path: '/admin/bookings', icon: CalendarCheck },
    { label: 'Guest Feedback', path: '/admin/feedback', icon: MessageSquare },
    { label: 'AI Analytics', path: '/admin/ai-insights', icon: Bot },
  ];

  return (
    <div className="min-h-screen flex bg-dark-950 text-white relative">
      {/* Admin Sidebar */}
      <aside className="w-64 glass border-r border-white/10 p-6 flex flex-col justify-between sticky top-0 h-screen z-30">
        <div className="space-y-8">
          {/* Logo */}
          <div className="space-y-2">
            <Link to="/" className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-dark-950 font-bold shadow-glow">
                <Hotel size={20} />
              </div>
              <span className="text-xl font-display font-bold gradient-text">SmartStay</span>
            </Link>
            <div className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-brand-500/10 text-brand-400 text-[10px] font-bold border border-brand-500/30 uppercase tracking-widest">
              <Shield size={10} />
              <span>Admin Console</span>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-brand-500 to-brand-400 text-dark-950 shadow-glow font-bold'
                      : 'text-dark-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Footer & Return to Main Site */}
        <div className="space-y-4 pt-6 border-t border-white/10">
          <Link
            to="/"
            className="flex items-center space-x-2 text-xs font-semibold text-dark-300 hover:text-white transition px-3 py-2 rounded-xl hover:bg-white/5"
          >
            <Home size={14} />
            <span>Return to Public Website</span>
          </Link>

          <div className="flex items-center justify-between glass p-3 rounded-xl border border-white/5">
            <div className="text-xs truncate">
              <p className="font-bold text-white truncate">{user?.name || 'Administrator'}</p>
              <p className="text-dark-400 truncate text-[11px]">{user?.email}</p>
            </div>
            <button
              onClick={() => {
                logout();
                navigate('/');
              }}
              title="Logout"
              className="text-dark-400 hover:text-red-400 transition p-1.5 rounded-lg hover:bg-white/5"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8 md:p-10 overflow-y-auto">
        <Outlet />
      </main>

      {/* Floating AI Chatbot Assistant */}
      <ChatWidget />
    </div>
  );
}