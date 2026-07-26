import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useChat } from '../hooks/useChat';
import { Sparkles, Send, X, Bot } from 'lucide-react';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const { messages, sendMessage, isLoading } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage(input);
    setInput('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-16 right-0 w-[calc(100vw-2rem)] sm:w-[26rem] h-[32rem] glass border border-brand-500/40 rounded-3xl shadow-glow flex flex-col overflow-hidden backdrop-blur-2xl bg-dark-950/95"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-brand-500/20 via-brand-400/10 to-teal-500/20 p-4 border-b border-white/10 flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-brand-500/20 border border-brand-500/30 text-brand-400 flex items-center justify-center font-bold">
                  <Bot size={18} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-sm flex items-center space-x-1.5">
                    <span>SmartStay AI Concierge</span>
                    <Sparkles size={12} className="text-brand-400 fill-brand-400 animate-pulse" />
                  </h3>
                  <span className="text-[10px] text-teal-400 flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-ping inline-block" />
                    <span>24/7 Hotel Booking Assistant</span>
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 text-dark-400 hover:text-white transition flex items-center justify-center"
              >
                <X size={16} />
              </button>
            </div>

            {/* Messages body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs sm:text-sm">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] p-3.5 rounded-2xl whitespace-pre-wrap leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-brand-500 to-brand-400 text-dark-950 font-semibold rounded-br-xs shadow-md'
                        : 'bg-dark-900/90 border border-white/10 text-dark-100 rounded-bl-xs shadow-lg'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-dark-900/90 border border-white/10 text-brand-400 text-xs p-3.5 rounded-2xl rounded-bl-xs flex items-center space-x-2">
                    <Bot size={14} className="animate-spin text-brand-400" />
                    <span className="text-dark-300 font-medium">Finding best suites for you...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input area */}
            <form onSubmit={handleSend} className="p-3 border-t border-white/10 flex gap-2 bg-dark-900/80">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask e.g. budget room for 1 guest..."
                className="flex-1 bg-dark-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-brand-400 placeholder:text-dark-500 transition"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="bg-gradient-to-r from-brand-500 to-brand-400 hover:from-brand-600 hover:to-brand-500 text-dark-950 px-4 py-2.5 rounded-xl text-xs font-bold transition disabled:opacity-50 flex items-center justify-center shadow-glow"
              >
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-gradient-to-r from-brand-500 to-brand-400 rounded-2xl shadow-glow flex items-center justify-center text-dark-950 hover:scale-105 transition-all border border-brand-300/40 group"
        title="Open AI Concierge"
      >
        <Bot size={26} className="group-hover:rotate-12 transition-transform" />
      </button>
    </div>
  );
}