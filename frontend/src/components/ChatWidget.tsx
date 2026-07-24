import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useChat } from '../hooks/useChat';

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
            className="absolute bottom-16 right-0 w-80 sm:w-96 h-[28rem] glass border border-brand-500/30 rounded-2xl shadow-glow flex flex-col overflow-hidden backdrop-blur-xl bg-dark-950/90"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-brand-500/20 to-teal-500/20 p-4 border-b border-white/10 flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-brand-400 animate-pulse" />
                <h3 className="font-display font-bold text-brand-400 text-base">SmartStay AI Concierge</h3>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-dark-400 hover:text-white transition text-lg">
                ✕
              </button>
            </div>

            {/* Messages body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-brand-500 text-dark-950 rounded-br-none font-medium'
                        : 'bg-dark-900 border border-white/10 text-dark-100 rounded-bl-none'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-dark-900 border border-white/10 text-brand-400 text-xs p-3 rounded-2xl rounded-bl-none flex items-center space-x-2">
                    <span className="animate-bounce">●</span>
                    <span className="animate-bounce delay-100">●</span>
                    <span className="animate-bounce delay-200">●</span>
                    <span className="ml-1 text-dark-400">AI is thinking...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input area */}
            <form onSubmit={handleSend} className="p-3 border-t border-white/10 flex gap-2 bg-dark-900/50">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about rooms, pricing, amenities..."
                className="flex-1 bg-dark-900 border border-white/10 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-brand-400 placeholder:text-dark-500"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="bg-brand-500 hover:bg-brand-400 text-dark-950 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition disabled:opacity-50"
              >
                Send
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-gradient-to-r from-brand-500 to-brand-400 rounded-full shadow-glow flex items-center justify-center text-2xl hover:scale-105 transition-all text-dark-950 border border-brand-300/40"
        title="Open AI Concierge"
      >
        💬
      </button>
    </div>
  );
}