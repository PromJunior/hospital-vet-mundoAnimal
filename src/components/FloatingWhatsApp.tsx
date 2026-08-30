import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, ArrowUp, X, Sparkles } from 'lucide-react';
import { CLINIC_INFO } from '../data/veterinaryData';
import { playSoftPop } from '../utils/soundEffects';

export default function FloatingWhatsApp() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBubbleTip, setShowBubbleTip] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentProgress = (window.scrollY / totalScroll) * 100;
      setScrollProgress(currentProgress);
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    playSoftPop(700);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
      
      {/* Interactive Tooltip Bubble */}
      <AnimatePresence>
        {showBubbleTip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="relative hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-900/95 border border-emerald-500/40 shadow-2xl text-xs text-white backdrop-blur-xl"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>¿Emergencia o consulta? Escríbenos al WhatsApp</span>
            <button
              onClick={() => setShowBubbleTip(false)}
              className="p-1 text-slate-400 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-3">
        {/* Scroll To Top Button with Progress Ring */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              onClick={scrollToTop}
              data-cursor="Subir al Inicio"
              className="relative w-12 h-12 rounded-full bg-slate-900/90 text-teal-400 border border-slate-700 flex items-center justify-center shadow-xl hover:bg-slate-800 transition"
              title="Volver arriba"
            >
              {/* Circular SVG Progress */}
              <svg className="absolute inset-0 w-full h-full -rotate-90">
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-slate-800"
                />
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="125.6"
                  strokeDashoffset={125.6 - (125.6 * scrollProgress) / 100}
                  className="text-teal-400 transition-all duration-150"
                />
              </svg>
              <ArrowUp className="w-5 h-5 relative z-10" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Main Floating WhatsApp Button */}
        <a
          href={CLINIC_INFO.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          data-cursor="WhatsApp 949305060"
          onClick={() => playSoftPop(850)}
          className="relative group p-4 rounded-full bg-gradient-to-tr from-emerald-600 via-emerald-500 to-teal-400 text-slate-950 font-bold shadow-[0_0_30px_rgba(16,185,129,0.6)] hover:shadow-[0_0_45px_rgba(16,185,129,0.9)] hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center"
          title="Escríbenos por WhatsApp"
        >
          {/* Animated pulsing ripple ring */}
          <span className="absolute -inset-1.5 rounded-full bg-emerald-500/40 animate-ping pointer-events-none" />
          <MessageCircle className="w-7 h-7 text-white fill-white relative z-10" />
        </a>
      </div>

    </div>
  );
}
