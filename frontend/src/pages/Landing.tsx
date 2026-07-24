import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRooms } from '../hooks/useRooms';
import { RoomCard } from '../components/RoomCard';
import { Sparkles, Bot, ShieldCheck, Clock, Star, ChevronDown, ArrowRight } from 'lucide-react';

export default function Landing() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  // Parallax animation transforms for Hero image & text
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacityText = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Rooms Data from Backend API
  const { data: pagedData, isLoading } = useRooms(0, 6, false);
  const featuredRooms = pagedData?.content || [];

  return (
    <div ref={containerRef} className="flex-1 flex flex-col space-y-24 overflow-hidden">
      {/* SECTION 1: PARALLAX HERO */}
      <section ref={heroRef} className="relative min-h-[90vh] flex items-center justify-center px-4 overflow-hidden">
        {/* Parallax Background Image */}
        <motion.div
          style={{ y: heroY, scale: heroScale }}
          className="absolute inset-0 z-0 bg-cover bg-center pointer-events-none"
        >
          <div
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage:
                'url("https://images.unsplash.com/photo-1542314831-c6a4d27ce66b?auto=format&fit=crop&w=2000&q=80")',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark-950/60 via-dark-950/80 to-dark-950" />
        </motion.div>

        {/* Hero Content */}
        <motion.div
          style={{ opacity: opacityText }}
          className="relative z-10 max-w-4xl mx-auto text-center space-y-8 px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-brand-500/10 text-brand-300 text-xs font-bold uppercase tracking-widest border border-brand-500/30 backdrop-blur-md"
          >
            <Sparkles size={14} className="text-brand-400" />
            <span>Welcome to SmartStay Luxury Hotel</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl sm:text-6xl md:text-7xl font-display font-bold leading-tight text-white"
          >
            Experience Luxury. <br />
            <span className="gradient-text">Redefined.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-dark-300 max-w-2xl mx-auto leading-relaxed"
          >
            Discover a new era of hospitality. Powered by 24/7 AI assistance, real-time booking precision, and world-class luxury accommodations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
          >
            <Link
              to="/rooms"
              className="bg-gradient-to-r from-brand-500 via-brand-400 to-amber-300 hover:from-brand-600 hover:to-brand-500 text-dark-950 px-8 py-4 rounded-2xl font-bold text-base transition shadow-glow flex items-center space-x-2 group"
            >
              <span>Explore All Suites</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>

            <a
              href="#featured-rooms"
              className="glass px-6 py-4 rounded-2xl text-white font-medium text-sm hover:bg-white/10 transition border border-white/10 flex items-center space-x-2"
            >
              <span>Scroll to Discover</span>
              <ChevronDown size={16} className="animate-bounce text-brand-400" />
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* SECTION 2: SCROLL-DRIVEN FEATURED SUITES SHOWCASE */}
      <section id="featured-rooms" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-white/10 pb-6"
        >
          <div>
            <span className="text-xs font-bold text-brand-400 uppercase tracking-widest">Handpicked Selections</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mt-1">Featured Luxury Accommodations</h2>
            <p className="text-dark-300 text-sm mt-1">Designed for maximum comfort, high-speed connectivity, and peaceful rest.</p>
          </div>

          <Link
            to="/rooms"
            className="text-brand-400 hover:text-brand-300 font-semibold text-sm flex items-center space-x-1 group"
          >
            <span>Browse All 11 Suites</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="glass rounded-3xl h-96 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredRooms.map((room, idx) => (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <RoomCard room={room} />
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* SECTION 3: SCROLL-DRIVEN AMENITIES SNAPSHOT GALLERY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-4 max-w-2xl mx-auto mb-16"
        >
          <span className="text-xs font-bold text-teal-400 uppercase tracking-widest">World-Class Experiences</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white">Unrivaled Hospitality Amenities</h2>
          <p className="text-dark-300 text-sm">Every detail at SmartStay is crafted to create unforgettable memories.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Item 1 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 group relative h-80 rounded-3xl overflow-hidden glass border border-white/10"
          >
            <img
              src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1000&q=80"
              alt="Infinity Pool"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 via-dark-950/30 to-transparent p-6 flex flex-col justify-end">
              <span className="text-xs font-bold text-brand-400 uppercase tracking-wider">Rooftop Pool</span>
              <h3 className="text-2xl font-display font-bold text-white">Panoramical Skyline Infinity Pool</h3>
            </div>
          </motion.div>

          {/* Item 2 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="group relative h-80 rounded-3xl overflow-hidden glass border border-white/10"
          >
            <img
              src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80"
              alt="Jacuzzi Bath"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 via-dark-950/30 to-transparent p-6 flex flex-col justify-end">
              <span className="text-xs font-bold text-brand-400 uppercase tracking-wider">Spa Suite</span>
              <h3 className="text-xl font-display font-bold text-white">Private Marble Jacuzzi</h3>
            </div>
          </motion.div>

          {/* Item 3 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="group relative h-80 rounded-3xl overflow-hidden glass border border-white/10"
          >
            <img
              src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80"
              alt="Gourmet Dining"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 via-dark-950/30 to-transparent p-6 flex flex-col justify-end">
              <span className="text-xs font-bold text-brand-400 uppercase tracking-wider">Fine Dining</span>
              <h3 className="text-xl font-display font-bold text-white">Chef's Michelin Dining</h3>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 4: SCROLL-DRIVEN AI CONCIERGE SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
        <div className="glass p-8 md:p-12 rounded-3xl border border-brand-500/30 relative overflow-hidden bg-gradient-to-br from-dark-900/90 via-dark-950/90 to-dark-900/90 shadow-glow">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-500/10 text-brand-400 text-xs font-bold border border-brand-500/30">
                <Bot size={16} />
                <span>24/7 AI Concierge Included</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white leading-tight">
                Have Questions? Ask Our <span className="gradient-text">Smart AI Concierge.</span>
              </h2>

              <p className="text-dark-300 text-base leading-relaxed">
                SmartStay comes equipped with an intelligent AI chatbot trained on our real-time room availability, amenities, and local recommendations.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-center space-x-3 text-sm text-dark-200">
                  <ShieldCheck size={18} className="text-brand-400" />
                  <span>Grounds answers in real hotel inventory without hallucinating prices</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-dark-200">
                  <Clock size={18} className="text-teal-400" />
                  <span>Instant responses day or night directly in your browser</span>
                </div>
              </div>
            </motion.div>

            {/* Interactive Chat Mockup Card */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass p-6 rounded-2xl border border-white/10 space-y-4 bg-dark-950/80 shadow-2xl"
            >
              <div className="flex items-center space-x-3 pb-4 border-b border-white/10">
                <div className="w-9 h-9 rounded-full bg-brand-500 flex items-center justify-center text-dark-950 font-bold">
                  <Bot size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">SmartStay Assistant</h4>
                  <span className="text-xs text-emerald-400 flex items-center space-x-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Online & Ready</span>
                  </span>
                </div>
              </div>

              <div className="space-y-3 text-xs sm:text-sm">
                <div className="bg-white/5 p-3 rounded-xl rounded-tl-none max-w-[85%] text-dark-200">
                  Hi there! 👋 Which room would you recommend for 2 guests looking for an ocean view?
                </div>
                <div className="bg-brand-500/20 border border-brand-500/30 p-3 rounded-xl rounded-tr-none ml-auto max-w-[85%] text-brand-200">
                  I recommend <strong>Room 601 (Royal Oceanview Deluxe)</strong>! It features a private balcony, ocean views, rainfall shower, and plush velvet seating at ₹4,200/night.
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 5: SCROLL-DRIVEN STATS & TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 space-y-16">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { label: 'Luxury Suites', val: '11' },
            { label: 'Guest Satisfaction', val: '99.8%' },
            { label: 'Booking Speed', val: '< 1 sec' },
            { label: 'AI Availability', val: '24/7' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass p-6 rounded-2xl border border-white/10"
            >
              <div className="text-3xl sm:text-4xl font-display font-bold text-brand-400 mb-1">{stat.val}</div>
              <div className="text-xs text-dark-400 font-medium uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Guest Reviews */}
        <div className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-display font-bold text-white">What Our Guests Say</h2>
            <p className="text-dark-300 text-sm mt-1">Verified reviews from past stay experiences.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Sarah Jenkins', room: 'Presidential Suite', text: 'The Presidential Suite surpassed all expectations. The jacuzzi, skyline view, and prompt AI assistance made our anniversary unforgettable.', rating: 5 },
              { name: 'David Miller', room: 'Executive 2BHK', text: 'Clean, incredibly spacious, and seamless check-in. The reservation process was faster than any other hotel platform.', rating: 5 },
              { name: 'Elena Rostova', room: 'Royal Oceanview', text: 'Breath-taking views and top-tier hospitality. The room description matched the reality 100%. Will definitely be returning!', rating: 5 },
            ].map((rev, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="glass p-6 rounded-2xl border border-white/10 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex text-amber-400 space-x-1">
                    {Array.from({ length: rev.rating }).map((_, r) => (
                      <Star key={r} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-dark-200 text-sm italic">"{rev.text}"</p>
                </div>
                <div className="pt-4 border-t border-white/5 flex justify-between items-center text-xs">
                  <span className="font-bold text-white">{rev.name}</span>
                  <span className="text-brand-400">{rev.room}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass p-12 md:p-16 rounded-3xl text-center border border-brand-500/40 relative overflow-hidden bg-gradient-to-r from-brand-900/40 via-dark-900 to-teal-900/40 shadow-glow"
        >
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-bold uppercase tracking-widest border border-brand-500/30">
              Limited Availability
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white">
              Ready for Your Ultimate Stay?
            </h2>
            <p className="text-dark-300 text-base">
              Book your room in under 60 seconds with instant confirmation and optional gourmet breakfast.
            </p>
            <div className="pt-4 flex justify-center">
              <Link
                to="/rooms"
                className="bg-gradient-to-r from-brand-500 to-brand-400 hover:from-brand-600 hover:to-brand-500 text-dark-950 px-9 py-4 rounded-2xl font-bold text-base transition shadow-glow flex items-center space-x-2"
              >
                <span>Reserve Your Room Now</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}