import { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useAuthStore } from '../store/authStore';
import ChatWidget from '../components/ChatWidget';
import { Sparkles, Shield, LogOut, LayoutDashboard, Hotel } from 'lucide-react';

export default function PublicLayout() {
  const { isAuthenticated, user, logout } = useAuthStore();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll Progress Bar spring animation
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-dark-950 text-white relative">
      {/* Top Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-500 via-amber-400 to-brand-300 z-50 origin-left shadow-[0_0_12px_#D4A853]"
        style={{ scaleX }}
      />

      {/* Floating Dynamic Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'backdrop-blur-xl bg-dark-950/85 border-b border-brand-500/20 shadow-elevated py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-dark-950 font-bold shadow-glow group-hover:scale-105 transition-transform">
              <Hotel size={22} />
            </div>
            <span className="text-2xl font-display font-bold gradient-text tracking-wide">
              SmartStay
            </span>
          </Link>

          <nav className="flex items-center space-x-8">
            <Link
              to="/rooms"
              className={`text-sm font-medium transition-colors relative py-1 ${
                location.pathname === '/rooms'
                  ? 'text-brand-400 font-semibold'
                  : 'text-dark-200 hover:text-white'
              }`}
            >
              Suites & Rooms
              {location.pathname === '/rooms' && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-400 rounded-full"
                />
              )}
            </Link>

            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <Link
                  to={user?.role === 'ADMIN' ? '/admin' : '/dashboard'}
                  className="flex items-center space-x-2 bg-brand-500/10 hover:bg-brand-500/20 border border-brand-500/30 text-brand-400 px-4 py-2 rounded-xl text-sm font-semibold transition"
                >
                  <LayoutDashboard size={16} />
                  <span>{user?.role === 'ADMIN' ? 'Admin Portal' : 'Dashboard'}</span>
                </Link>
                <button
                  onClick={logout}
                  className="flex items-center space-x-1.5 text-dark-300 hover:text-red-400 text-sm font-medium transition px-3 py-2 rounded-xl hover:bg-white/5"
                >
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  to="/login"
                  className="text-dark-200 hover:text-white text-sm font-medium px-4 py-2 rounded-xl transition hover:bg-white/5"
                >
                  Log In
                </Link>
                <Link
                  to="/signup"
                  className="bg-gradient-to-r from-brand-500 to-brand-400 hover:from-brand-600 hover:to-brand-500 text-dark-950 px-5 py-2.5 rounded-xl text-sm font-bold transition shadow-glow flex items-center space-x-1.5"
                >
                  <Sparkles size={15} />
                  <span>Reserve Stay</span>
                </Link>
              </div>
            )}
          </nav>
        </div>
      </header>

      {/* Main Page Content */}
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10 bg-dark-950 text-dark-400 text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-3">
            <span className="text-xl font-display font-bold gradient-text">SmartStay</span>
            <p className="text-xs text-dark-400 leading-relaxed">
              Redefining luxury hospitality with intelligent AI assistance and seamless stay experiences.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/" className="hover:text-brand-400 transition">Home</Link></li>
              <li><Link to="/rooms" className="hover:text-brand-400 transition">Explore Suites</Link></li>
              <li><Link to="/login" className="hover:text-brand-400 transition">Guest Portal</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">Amenities</h4>
            <ul className="space-y-2 text-xs">
              <li>Infinity Rooftop Pool</li>
              <li>24/7 AI Concierge</li>
              <li>Gourmet Dining</li>
              <li>Organic Spa Bath</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">Contact & Support</h4>
            <p className="text-xs text-dark-400">concierge@smartstay.com</p>
            <p className="text-xs text-dark-400 mt-1">+1 (800) SMART-STAY</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-xs">
          <p>© 2026 SmartStay Hotel Booking Platform. All rights reserved.</p>
          <div className="flex items-center space-x-2 text-brand-400/80 mt-2 sm:mt-0">
            <Shield size={14} />
            <span>Secure Spring Boot & Security 6 Token Authentication</span>
          </div>
        </div>
      </footer>

      {/* Floating AI Chatbot Concierge */}
      <ChatWidget />
    </div>
  );
}