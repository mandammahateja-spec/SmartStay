import os

base_dir = r"C:\Users\User\.gemini\antigravity\scratch\smartstay\frontend"
os.makedirs(base_dir, exist_ok=True)

files = {}

# 1. package.json
files["package.json"] = """{
  "name": "smartstay-frontend",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.26.0",
    "@tanstack/react-query": "^5.51.0",
    "axios": "^1.7.3",
    "zustand": "^4.5.4",
    "react-hook-form": "^7.52.0",
    "@hookform/resolvers": "^3.9.0",
    "zod": "^3.23.8",
    "lucide-react": "^0.424.0",
    "date-fns": "^3.6.0",
    "react-hot-toast": "^2.4.1",
    "framer-motion": "^11.3.0",
    "clsx": "^2.1.1",
    "tailwind-merge": "^2.4.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.3",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.1",
    "autoprefixer": "^10.4.19",
    "postcss": "^8.4.39",
    "tailwindcss": "^3.4.6",
    "typescript": "^5.5.3",
    "vite": "^5.3.4"
  }
}"""

# 2. tsconfig.json
files["tsconfig.json"] = """{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": { "@/*": ["src/*"] }
  },
  "include": ["src"]
}"""

# 3. tsconfig.app.json
files["tsconfig.app.json"] = """{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "composite": true,
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.app.tsbuildinfo",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"]
}"""

# 4. vite.config.ts
files["vite.config.ts"] = """import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') }
  },
  server: {
    port: 5173,
    proxy: {
      '/api': { target: 'http://localhost:8080', changeOrigin: true },
      '/uploads': { target: 'http://localhost:8080', changeOrigin: true }
    }
  }
});"""

# 5. tailwind.config.ts
files["tailwind.config.ts"] = """import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FFF9EB', 100: '#FFF0C6', 200: '#FFE088', 300: '#FFCB45',
          400: '#D4A853', 500: '#C4922A', 600: '#A37318', 700: '#7A5512',
          800: '#52390D', 900: '#2E2008',
        },
        teal: {
          50: '#E6F5F4', 100: '#B3E0DD', 200: '#80CBC6', 300: '#4DB6AF',
          400: '#26A69A', 500: '#1A5653', 600: '#164A47', 700: '#113B38',
          800: '#0D2D2B', 900: '#091F1E',
        },
        dark: {
          50: '#F8FAFC', 100: '#F1F5F9', 200: '#E2E8F0', 300: '#CBD5E1',
          400: '#94A3B8', 500: '#64748B', 600: '#475569', 700: '#334155',
          800: '#1E293B', 900: '#0F172A', 950: '#020617',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      borderRadius: {
        'sm': '0.25rem', 'DEFAULT': '0.5rem', 'md': '0.625rem',
        'lg': '0.875rem', 'xl': '1rem', '2xl': '1.25rem', '3xl': '1.5rem',
      },
      boxShadow: {
        'glass': '0 4px 30px rgba(0, 0, 0, 0.1)',
        'glow': '0 0 20px rgba(212, 168, 83, 0.3)',
        'card': '0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)',
        'card-hover': '0 10px 25px rgba(0,0,0,0.15)',
        'elevated': '0 20px 50px rgba(0,0,0,0.2)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'shimmer': 'shimmer 2s linear infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        slideDown: { '0%': { opacity: '0', transform: 'translateY(-10px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        scaleIn: { '0%': { opacity: '0', transform: 'scale(0.95)' }, '100%': { opacity: '1', transform: 'scale(1)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        float: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
      },
      backdropBlur: { xs: '2px' },
    },
  },
  plugins: [],
} satisfies Config;"""

# 6. postcss.config.js
files["postcss.config.js"] = """export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};"""

# 7. index.html
files["index.html"] = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <link rel="icon" type="image/svg+xml" href="/vite.svg" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="SmartStay - Premium hotel booking platform with AI-powered assistant" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <title>SmartStay — Premium Hotel Booking</title>
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/src/main.tsx"></script>
</body>
</html>"""

# 8. src/main.tsx
files["src/main.tsx"] = """import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);"""

# 9. src/index.css
files["src/index.css"] = """@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-dark-950 text-dark-100 font-sans antialiased;
  }
}

@layer utilities {
  .glass {
    @apply backdrop-blur-md bg-white/5 border border-white/10;
  }
  .glass-card {
    @apply backdrop-blur-md bg-dark-900/60 border border-white/5;
  }
  .gradient-text {
    @apply bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent;
  }
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}
::-webkit-scrollbar-track {
  @apply bg-dark-950;
}
::-webkit-scrollbar-thumb {
  @apply bg-dark-700 rounded-full;
}
::-webkit-scrollbar-thumb:hover {
  @apply bg-dark-600;
}"""

# utils/cn
files["src/utils/cn.ts"] = """import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }
"""

# 10. src/App.tsx
files["src/App.tsx"] = """import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';
import AdminLayout from './layouts/AdminLayout';
import ProtectedRoute from './components/ProtectedRoute';

import Landing from './pages/Landing';
import Rooms from './pages/Rooms';
import RoomDetail from './pages/RoomDetail';
import Login from './pages/Login';
import Signup from './pages/Signup';

import Dashboard from './pages/Dashboard';
import MyBookings from './pages/MyBookings';
import BookRoom from './pages/BookRoom';

import AdminDashboard from './pages/admin/AdminDashboard';
import AdminRooms from './pages/admin/AdminRooms';
import AdminBookings from './pages/admin/AdminBookings';
import AdminFeedback from './pages/admin/AdminFeedback';
import AiInsights from './pages/admin/AiInsights';

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Landing />} />
            <Route path="/rooms" element={<Rooms />} />
            <Route path="/rooms/:id" element={<RoomDetail />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Route>

          <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/dashboard/bookings" element={<MyBookings />} />
            <Route path="/dashboard/book/:roomId" element={<BookRoom />} />
          </Route>

          <Route element={<ProtectedRoute adminOnly><AdminLayout /></ProtectedRoute>}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/rooms" element={<AdminRooms />} />
            <Route path="/admin/bookings" element={<AdminBookings />} />
            <Route path="/admin/feedback" element={<AdminFeedback />} />
            <Route path="/admin/ai-insights" element={<AiInsights />} />
          </Route>
        </Routes>
      </Router>
      <Toaster position="top-center" toastOptions={{ className: 'glass text-dark-50' }} />
    </QueryClientProvider>
  );
}"""

# 11. types
files["src/types/index.ts"] = """export interface User { id: number; name: string; email: string; role: 'USER' | 'ADMIN'; createdAt: string; }
export interface AuthResponse { accessToken: string; refreshToken: string; user: User; }
export interface Room { id: number; roomNumber: string; roomTypes: string[]; cost: number; capacity: number; description: string; isActive: boolean; images: string[]; createdAt: string; }
export interface BookingCustomizations { extraBed: boolean; breakfast: boolean; airportPickup: boolean; lateCheckout: boolean; roomDecoration: boolean; }
export interface Booking { id: number; room: Room; user: User; startTime: string; endTime: string; durationHours: number; totalCost: number; paymentMethod: string; phoneNumber: string; customizations: BookingCustomizations; status: 'CONFIRMED' | 'CHECKED_IN' | 'CHECKED_OUT' | 'CANCELLED'; createdAt: string; }
export interface Feedback { id: number; room: Room; user: User; rating: number; comment: string; createdAt: string; }
export interface ApiResponse<T> { status: number; message: string; data: T; timestamp: string; }
export interface PagedResponse<T> { content: T[]; pageNumber: number; pageSize: number; totalElements: number; totalPages: number; isLast: boolean; }
export interface ChatResponse { reply: string; success: boolean; }"""

# 12. src/api/client.ts
files["src/api/client.ts"] = """import axios from 'axios';
import { useAuthStore } from '../store/authStore';

const client = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api' });
client.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
export default client;
"""

# store
files["src/store/authStore.ts"] = """import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, AuthResponse } from '../types';

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  setAuth: (data: AuthResponse) => void;
  setUser: (user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(persist((set) => ({
  user: null, accessToken: null, refreshToken: null, isAuthenticated: false,
  setAuth: (data) => set({ user: data.user, accessToken: data.accessToken, refreshToken: data.refreshToken, isAuthenticated: true }),
  setUser: (user) => set({ user }),
  logout: () => set({ user: null, accessToken: null, refreshToken: null, isAuthenticated: false }),
}), { name: 'smartstay-auth' }));"""

# Components
files["src/components/ui/Button.tsx"] = """import React from 'react';
import { cn } from '../../utils/cn';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'primary'|'secondary'|'outline'|'ghost'|'danger'; size?: 'sm'|'md'|'lg'; isLoading?: boolean; }
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant = 'primary', size = 'md', isLoading, children, disabled, ...props }, ref) => {
  const variants = { primary: 'bg-brand-500 hover:bg-brand-400 text-dark-950 font-semibold shadow-glow', secondary: 'bg-teal-600 hover:bg-teal-500 text-white', outline: 'border border-dark-600 hover:border-brand-500 hover:text-brand-400 text-dark-200', ghost: 'hover:bg-dark-800 text-dark-200', danger: 'bg-red-500/10 text-red-500 hover:bg-red-500/20 border border-red-500/50' };
  const sizes = { sm: 'px-3 py-1.5 text-sm', md: 'px-4 py-2', lg: 'px-6 py-3 text-lg' };
  return (
    <button ref={ref} className={cn('inline-flex items-center justify-center rounded-md transition-all duration-200', variants[variant], sizes[size], (disabled || isLoading) && 'opacity-50 cursor-not-allowed', className)} disabled={disabled || isLoading} {...props}>
      {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
      {children}
    </button>
  );
});
Button.displayName = 'Button';"""

files["src/components/ui/Input.tsx"] = """import React from 'react';
import { cn } from '../../utils/cn';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> { label?: string; error?: string; icon?: React.ReactNode; }
export const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, label, error, icon, ...props }, ref) => {
  return (
    <div className="w-full">
      {label && <label className="block text-sm font-medium text-dark-200 mb-1">{label}</label>}
      <div className="relative">
        {icon && <div className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-400">{icon}</div>}
        <input ref={ref} className={cn('w-full bg-dark-900 border border-dark-700 rounded-md py-2 px-3 text-dark-50 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors placeholder:text-dark-600', icon && 'pl-10', error && 'border-red-500 focus:border-red-500 focus:ring-red-500', className)} {...props} />
      </div>
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
});
Input.displayName = 'Input';"""

files["src/components/ui/Card.tsx"] = """import React from 'react';
import { cn } from '../../utils/cn';
export const Card = ({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('glass-card rounded-xl p-6 shadow-card', className)} {...props}>{children}</div>
);"""

files["src/components/ui/Badge.tsx"] = """import { cn } from '../../utils/cn';
export const Badge = ({ children, status, className }: { children: React.ReactNode, status?: string, className?: string }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'CONFIRMED': return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
      case 'CHECKED_IN': return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'CHECKED_OUT': return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
      case 'CANCELLED': return 'bg-red-500/20 text-red-400 border-red-500/50';
      default: return 'bg-brand-500/20 text-brand-400 border-brand-500/50';
    }
  };
  return <span className={cn('px-2.5 py-0.5 rounded-full text-xs font-medium border', getStatusColor(), className)}>{children}</span>;
};"""

files["src/components/ProtectedRoute.tsx"] = """import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
export default function ProtectedRoute({ children, adminOnly = false }: { children?: React.ReactNode, adminOnly?: boolean }) {
  const { isAuthenticated, user } = useAuthStore();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (adminOnly && user?.role !== 'ADMIN') return <Navigate to="/dashboard" replace />;
  return <>{children ? children : <Outlet />}</>;
}"""

# Layouts
files["src/layouts/PublicLayout.tsx"] = """import { Outlet, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
export default function PublicLayout() {
  const { isAuthenticated, user, logout } = useAuthStore();
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 glass border-b-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="text-2xl font-display font-bold gradient-text">SmartStay</Link>
          <nav className="flex gap-6">
            <Link to="/rooms" className="text-dark-200 hover:text-brand-400 transition-colors">Rooms</Link>
            {isAuthenticated ? (
              <div className="flex gap-4 items-center">
                <Link to={user?.role === 'ADMIN' ? '/admin' : '/dashboard'} className="text-brand-400">Dashboard</Link>
                <button onClick={logout} className="text-dark-200 hover:text-white">Logout</button>
              </div>
            ) : (
              <div className="flex gap-4">
                <Link to="/login" className="text-dark-200 hover:text-white">Login</Link>
                <Link to="/signup" className="text-brand-400">Sign Up</Link>
              </div>
            )}
          </nav>
        </div>
      </header>
      <main className="flex-1 flex flex-col"><Outlet /></main>
      <footer className="py-8 border-t border-dark-800 text-center text-dark-500">
        <p>© 2026 SmartStay. All rights reserved.</p>
      </footer>
    </div>
  );
}"""

files["src/layouts/DashboardLayout.tsx"] = """import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
export default function DashboardLayout() {
  const { user, logout } = useAuthStore(); const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <aside className="w-full md:w-64 glass-card border-r-0 md:border-r border-b md:border-b-0 border-white/5 p-6 flex flex-col">
        <Link to="/" className="text-2xl font-display font-bold gradient-text mb-8 hidden md:block">SmartStay</Link>
        <nav className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible">
          <Link to="/dashboard" className="text-dark-200 hover:text-brand-400">Overview</Link>
          <Link to="/dashboard/bookings" className="text-dark-200 hover:text-brand-400">My Bookings</Link>
          <Link to="/rooms" className="text-dark-200 hover:text-brand-400">Book a Room</Link>
        </nav>
        <div className="mt-auto hidden md:block pt-8">
          <p className="text-sm text-dark-400 mb-2">{user?.name}</p>
          <button onClick={() => { logout(); navigate('/'); }} className="text-red-400 text-sm hover:text-red-300">Logout</button>
        </div>
      </aside>
      <main className="flex-1 p-6 md:p-10 overflow-auto"><Outlet /></main>
    </div>
  );
}"""

files["src/layouts/AdminLayout.tsx"] = """import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
export default function AdminLayout() {
  const { logout } = useAuthStore(); const navigate = useNavigate();
  return (
    <div className="min-h-screen flex">
      <aside className="w-64 glass-card border-r border-white/5 p-6 flex flex-col">
        <Link to="/" className="text-2xl font-display font-bold gradient-text mb-8">SmartStay Admin</Link>
        <nav className="flex flex-col gap-4">
          <Link to="/admin" className="text-dark-200 hover:text-brand-400">Dashboard</Link>
          <Link to="/admin/rooms" className="text-dark-200 hover:text-brand-400">Rooms</Link>
          <Link to="/admin/bookings" className="text-dark-200 hover:text-brand-400">Bookings</Link>
          <Link to="/admin/feedback" className="text-dark-200 hover:text-brand-400">Feedback</Link>
          <Link to="/admin/ai-insights" className="text-dark-200 hover:text-brand-400">AI Insights</Link>
        </nav>
        <div className="mt-auto pt-8">
          <button onClick={() => { logout(); navigate('/'); }} className="text-red-400 text-sm hover:text-red-300">Logout</button>
        </div>
      </aside>
      <main className="flex-1 p-10 overflow-auto"><Outlet /></main>
    </div>
  );
}"""

# Pages
files["src/pages/Landing.tsx"] = """import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
export default function Landing() {
  return (
    <div className="flex-1 flex flex-col">
      <section className="relative flex-1 flex items-center justify-center min-h-[80vh] px-4 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900/50 to-dark-950 pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto space-y-8 animate-slide-up">
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight">Experience Luxury. <br/><span className="gradient-text">Redefined.</span></h1>
          <p className="text-lg md:text-xl text-dark-300 max-w-2xl mx-auto">Discover a new standard of hospitality with SmartStay. Intelligent booking, personalized experiences, and world-class comfort.</p>
          <div className="flex gap-4 justify-center"><Link to="/rooms"><Button size="lg">Book Your Stay</Button></Link></div>
        </div>
      </section>
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <h2 className="text-3xl font-display mb-12 text-center">Why Choose SmartStay?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="text-center space-y-4 hover:-translate-y-2 transition-transform">
            <div className="w-12 h-12 rounded-full bg-brand-500/20 text-brand-400 flex items-center justify-center mx-auto text-2xl">🤖</div>
            <h3 className="text-xl font-semibold text-white">AI Concierge</h3>
            <p className="text-dark-300">24/7 intelligent assistance for all your needs.</p>
          </Card>
          <Card className="text-center space-y-4 hover:-translate-y-2 transition-transform">
            <div className="w-12 h-12 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center mx-auto text-2xl">⚡</div>
            <h3 className="text-xl font-semibold text-white">Instant Booking</h3>
            <p className="text-dark-300">Seamless and lightning-fast reservation process.</p>
          </Card>
          <Card className="text-center space-y-4 hover:-translate-y-2 transition-transform">
            <div className="w-12 h-12 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center mx-auto text-2xl">✨</div>
            <h3 className="text-xl font-semibold text-white">Premium Comfort</h3>
            <p className="text-dark-300">World-class amenities for a memorable stay.</p>
          </Card>
        </div>
      </section>
    </div>
  );
}"""

files["src/pages/Rooms.tsx"] = """import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
const MOCK_ROOMS = [
  { id: 1, roomNumber: '101', roomTypes: ['DELUXE', 'SEA_VIEW'], cost: 250, capacity: 2, description: 'Beautiful sea view room' },
  { id: 2, roomNumber: '102', roomTypes: ['SUITE'], cost: 500, capacity: 4, description: 'Luxury suite with living area' },
];
export default function Rooms() {
  const [rooms] = useState(MOCK_ROOMS);
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-display font-bold mb-8">Our Rooms</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {rooms.map(room => (
          <Card key={room.id} className="flex flex-col">
            <div className="h-48 bg-dark-800 rounded-lg mb-4 flex items-center justify-center text-dark-500">Image Placeholder</div>
            <h3 className="text-xl font-bold mb-2">Room {room.roomNumber}</h3>
            <div className="flex gap-2 mb-4 flex-wrap">
              {room.roomTypes.map(type => (
                <span key={type} className="px-2 py-1 text-xs bg-dark-800 rounded-full text-brand-400">{type}</span>
              ))}
            </div>
            <p className="text-dark-300 mb-4 line-clamp-2">{room.description}</p>
            <div className="mt-auto flex items-center justify-between">
              <span className="text-xl font-bold">${room.cost}<span className="text-sm text-dark-400 font-normal">/night</span></span>
              <Link to={`/rooms/${room.id}`}><Button size="sm">View Details</Button></Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}"""

files["src/pages/RoomDetail.tsx"] = """import { useParams, Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
export default function RoomDetail() {
  const { id } = useParams();
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Card className="p-8">
        <div className="h-64 bg-dark-800 rounded-lg mb-8"></div>
        <h1 className="text-4xl font-display font-bold mb-4">Room {id}</h1>
        <p className="text-dark-300 mb-8">Detailed description of the room goes here. It includes all the luxurious amenities and features.</p>
        <div className="flex justify-between items-center border-t border-dark-800 pt-8">
          <span className="text-3xl font-bold">$250<span className="text-lg text-dark-400 font-normal">/night</span></span>
          <Link to={`/dashboard/book/${id}`}><Button size="lg">Book Now</Button></Link>
        </div>
      </Card>
    </div>
  );
}"""

files["src/pages/Login.tsx"] = """import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useAuthStore } from '../store/authStore';

const schema = z.object({ email: z.string().email(), password: z.string().min(6) });
type FormData = z.infer<typeof schema>;

export default function Login() {
  const [loading, setLoading] = useState(false); const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });
  const setAuth = useAuthStore(s => s.setAuth);

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setAuth({ accessToken: 'mock', refreshToken: 'mock', user: { id: 1, name: 'Test User', email: data.email, role: 'USER', createdAt: new Date().toISOString() } });
      navigate('/dashboard');
    }, 1000);
  };
  return (
    <div className="flex-1 flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8">
        <h2 className="text-3xl font-display font-bold text-center mb-6">Welcome Back</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Email" type="email" {...register('email')} error={errors.email?.message} />
          <Input label="Password" type="password" {...register('password')} error={errors.password?.message} />
          <Button type="submit" className="w-full" isLoading={loading}>Log In</Button>
        </form>
        <p className="text-center mt-6 text-dark-300">Don't have an account? <Link to="/signup" className="text-brand-400 hover:underline">Sign up</Link></p>
      </Card>
    </div>
  );
}"""

files["src/pages/Signup.tsx"] = """import { Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
export default function Signup() {
  return (
    <div className="flex-1 flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8">
        <h2 className="text-3xl font-display font-bold text-center mb-6">Create Account</h2>
        <p className="text-center text-dark-300 mb-6">Signup form goes here...</p>
        <p className="text-center text-dark-300">Already have an account? <Link to="/login" className="text-brand-400 hover:underline">Log in</Link></p>
      </Card>
    </div>
  );
}"""

files["src/pages/Dashboard.tsx"] = """import { Card } from '../components/ui/Card';
export default function Dashboard() {
  return (
    <div className="space-y-8 animate-fade-in">
      <h1 className="text-3xl font-display font-bold">Welcome back!</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card><h3 className="text-dark-300 mb-2">Total Bookings</h3><p className="text-3xl font-bold">5</p></Card>
        <Card><h3 className="text-dark-300 mb-2">Upcoming Stays</h3><p className="text-3xl font-bold">1</p></Card>
      </div>
    </div>
  );
}"""

files["src/pages/MyBookings.tsx"] = """import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
export default function MyBookings() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-display font-bold">My Bookings</h1>
      <div className="space-y-4">
        <Card className="flex justify-between items-center">
          <div><h3 className="text-xl font-bold mb-1">Room 101</h3><p className="text-dark-300">Oct 12 - Oct 15 • $750</p></div>
          <Badge status="CONFIRMED">CONFIRMED</Badge>
        </Card>
      </div>
    </div>
  );
}"""

files["src/pages/BookRoom.tsx"] = """import { useParams } from 'react-router-dom';
import { Card } from '../components/ui/Card';
export default function BookRoom() {
  const { roomId } = useParams();
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <h1 className="text-3xl font-display font-bold">Book Room {roomId}</h1>
      <Card><p className="text-dark-300">Booking flow goes here...</p></Card>
    </div>
  );
}"""

# Admin
files["src/pages/admin/AdminDashboard.tsx"] = """export default function AdminDashboard() { return <div><h1 className="text-3xl font-display font-bold">Admin Dashboard</h1></div>; }"""
files["src/pages/admin/AdminRooms.tsx"] = """export default function AdminRooms() { return <div><h1 className="text-3xl font-display font-bold">Manage Rooms</h1></div>; }"""
files["src/pages/admin/AdminBookings.tsx"] = """export default function AdminBookings() { return <div><h1 className="text-3xl font-display font-bold">Manage Bookings</h1></div>; }"""
files["src/pages/admin/AdminFeedback.tsx"] = """export default function AdminFeedback() { return <div><h1 className="text-3xl font-display font-bold">Manage Feedback</h1></div>; }"""
files["src/pages/admin/AiInsights.tsx"] = """export default function AiInsights() { return <div><h1 className="text-3xl font-display font-bold">AI Insights</h1></div>; }"""


for path, content in files.items():
    full_path = os.path.join(base_dir, path)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, "w", encoding="utf-8") as f:
        f.write(content)
print("Files generated successfully.")
