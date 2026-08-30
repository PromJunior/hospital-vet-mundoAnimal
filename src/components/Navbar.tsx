import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  HeartPulse, 
  Phone, 
  MessageCircle, 
  Clock, 
  Sparkles, 
  Menu, 
  X, 
  Volume2, 
  VolumeX, 
  MousePointer, 
  MapPin,
  ChevronDown
} from 'lucide-react';
import { CLINIC_INFO } from '../data/veterinaryData';
import { CursorStyle } from '../types';
import { toggleSoundEffects, isSoundEnabled, playSoftPop } from '../utils/soundEffects';

interface NavbarProps {
  cursorStyle: CursorStyle;
  onCursorStyleChange: (style: CursorStyle) => void;
  onOpenBooking: () => void;
}

export default function Navbar({ cursorStyle, onCursorStyleChange, onOpenBooking }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cursorMenuOpen, setCursorMenuOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState(true);

  // Check clinic opening hours in real time
  useEffect(() => {
    const checkSchedule = () => {
      const now = new Date();
      const day = now.getDay(); // 0 is Sunday, 1-6 Mon-Sat
      const hours = now.getHours();

      if (day === 0) {
        // Sunday 9 AM to 8 PM (20:00)
        setIsOpenNow(hours >= 9 && hours < 20);
      } else {
        // Mon-Sat 8 AM to 12 AM (24:00)
        setIsOpenNow(hours >= 8 || hours < 1);
      }
    };
    checkSchedule();
    const timer = setInterval(checkSchedule, 60000);
    return () => clearInterval(timer);
  }, []);

  // Scroll listener for glassmorphism intensity
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSoundToggle = () => {
    const newState = toggleSoundEffects();
    setSoundOn(newState);
    if (newState) playSoftPop(800);
  };

  const cursorStylesList: { id: CursorStyle; name: string; icon: string }[] = [
    { id: 'glow', name: 'Anillo Neón', icon: '✨' },
    { id: 'paw', name: 'Huellita Pet', icon: '🐾' },
    { id: 'minimal', name: 'Punto Preciso', icon: '🎯' },
    { id: 'trail', name: 'Estela Fluida', icon: '💫' }
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-slate-900/90 backdrop-blur-xl border-b border-teal-500/20 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
            : 'bg-gradient-to-b from-slate-950/90 via-slate-900/50 to-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <a
              href="#inicio"
              data-cursor="Mundo Animal"
              onClick={() => playSoftPop(500)}
              className="flex items-center gap-3 group"
            >
              <div className="relative">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-teal-600 via-teal-500 to-emerald-400 p-0.5 shadow-[0_0_20px_rgba(20,184,166,0.5)] group-hover:shadow-[0_0_28px_rgba(45,212,191,0.8)] transition duration-300">
                  <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center">
                    <HeartPulse className="w-6 h-6 text-teal-400 group-hover:scale-110 transition duration-300" />
                  </div>
                </div>
                {/* Live pulse dot */}
                <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-slate-900"></span>
                </span>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg sm:text-xl font-black tracking-tight text-white group-hover:text-teal-300 transition">
                    Mundo Animal
                  </span>
                  <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider rounded-md bg-teal-500/20 text-teal-300 border border-teal-500/30">
                    Hospital
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <MapPin className="w-3 h-3 text-teal-400 shrink-0" />
                  <span className="text-teal-200/90 font-medium">Sede El Milagro</span>
                  <span className="text-slate-600">•</span>
                  <span className={`inline-flex items-center gap-1 text-[11px] font-semibold ${isOpenNow ? 'text-emerald-400' : 'text-amber-400'}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${isOpenNow ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
                    {isOpenNow ? 'Abierto hoy' : 'Próxima apertura'}
                  </span>
                </div>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 bg-slate-800/60 p-1.5 rounded-full border border-slate-700/60 backdrop-blur-md">
              <a
                href="#inicio"
                data-cursor="Ir a Inicio"
                onClick={() => playSoftPop(600)}
                className="px-4 py-2 rounded-full text-sm font-medium text-slate-200 hover:text-white hover:bg-slate-700/60 transition"
              >
                Inicio
              </a>
              <a
                href="#servicios"
                data-cursor="Ver Servicios"
                onClick={() => playSoftPop(600)}
                className="px-4 py-2 rounded-full text-sm font-medium text-slate-200 hover:text-white hover:bg-slate-700/60 transition"
              >
                Servicios
              </a>
              <a
                href="#urgencias"
                data-cursor="Urgencias 24h"
                onClick={() => playSoftPop(700)}
                className="px-4 py-2 rounded-full text-sm font-semibold text-rose-300 hover:text-rose-200 hover:bg-rose-950/40 transition flex items-center gap-1.5"
              >
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                Urgencias
              </a>
              <a
                href="#galeria"
                data-cursor="Ver Galería"
                onClick={() => playSoftPop(600)}
                className="px-4 py-2 rounded-full text-sm font-medium text-slate-200 hover:text-white hover:bg-slate-700/60 transition"
              >
                Galería
              </a>
              <a
                href="#testimonios"
                data-cursor="Opiniones"
                onClick={() => playSoftPop(600)}
                className="px-4 py-2 rounded-full text-sm font-medium text-slate-200 hover:text-white hover:bg-slate-700/60 transition"
              >
                Opiniones
              </a>
              <a
                href="#ubicacion"
                data-cursor="Cómo llegar"
                onClick={() => playSoftPop(600)}
                className="px-4 py-2 rounded-full text-sm font-medium text-slate-200 hover:text-white hover:bg-slate-700/60 transition"
              >
                Ubicación
              </a>
            </nav>

            {/* Right Action Controls */}
            <div className="flex items-center gap-2.5">
              {/* Custom Cursor Selector Dropdown */}
              <div className="relative hidden md:block">
                <button
                  onClick={() => {
                    setCursorMenuOpen(!cursorMenuOpen);
                    playSoftPop(650);
                  }}
                  data-cursor="Cambiar Cursor"
                  className="px-3 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-teal-500/30 text-xs font-semibold text-teal-300 flex items-center gap-1.5 transition"
                  title="Personalizar diseño del cursor"
                >
                  <MousePointer className="w-3.5 h-3.5 text-teal-400" />
                  <span>Cursor</span>
                  <ChevronDown className={`w-3 h-3 transition-transform ${cursorMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {cursorMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-48 rounded-2xl bg-slate-900/95 border border-teal-500/30 shadow-2xl p-2 z-50 backdrop-blur-xl"
                    >
                      <div className="text-[10px] font-bold text-slate-400 uppercase px-2 py-1 tracking-wider">
                        Estilos de Cursor
                      </div>
                      {cursorStylesList.map(item => (
                        <button
                          key={item.id}
                          onClick={() => {
                            onCursorStyleChange(item.id);
                            setCursorMenuOpen(false);
                            playSoftPop(850);
                          }}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition ${
                            cursorStyle === item.id
                              ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40'
                              : 'text-slate-300 hover:bg-slate-800'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span>{item.icon}</span>
                            <span>{item.name}</span>
                          </span>
                          {cursorStyle === item.id && (
                            <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                          )}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Sound Effects Toggle */}
              <button
                onClick={handleSoundToggle}
                data-cursor={soundOn ? 'Silenciar Efectos' : 'Activar Sonidos'}
                className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-300 hover:text-teal-300 transition"
                title={soundOn ? 'Sonidos activos' : 'Activar sonidos interactivos'}
              >
                {soundOn ? (
                  <Volume2 className="w-4 h-4 text-teal-400" />
                ) : (
                  <VolumeX className="w-4 h-4 text-slate-400" />
                )}
              </button>

              {/* Phone Quick Call */}
              <a
                href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`}
                data-cursor="Llamar 949 305 060"
                onClick={() => playSoftPop(750)}
                className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-200 text-xs font-bold transition"
              >
                <Phone className="w-3.5 h-3.5 text-teal-400" />
                <span>{CLINIC_INFO.phone}</span>
              </a>

              {/* Appointment CTA */}
              <button
                onClick={() => {
                  onOpenBooking();
                  playSoftPop(900);
                }}
                data-cursor="Agendar Cita"
                className="relative group overflow-hidden px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-teal-500 via-emerald-500 to-teal-400 text-slate-950 font-bold text-xs sm:text-sm shadow-[0_0_20px_rgba(20,184,166,0.4)] hover:shadow-[0_0_30px_rgba(45,212,191,0.7)] transition duration-300 flex items-center gap-1.5"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Agendar Cita</span>
                <Sparkles className="w-3.5 h-3.5 animate-bounce" />
              </button>

              {/* Mobile menu trigger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl bg-slate-800 text-slate-200 border border-slate-700 hover:text-white"
                aria-label="Abrir menú"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-slate-900/95 border-b border-slate-800 px-4 pt-4 pb-6 mt-3 space-y-3 backdrop-blur-xl"
            >
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="#inicio"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-3 rounded-xl bg-slate-800/80 text-sm font-medium text-slate-200 text-center hover:bg-slate-700"
                >
                  Inicio
                </a>
                <a
                  href="#servicios"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-3 rounded-xl bg-slate-800/80 text-sm font-medium text-slate-200 text-center hover:bg-slate-700"
                >
                  Servicios
                </a>
                <a
                  href="#urgencias"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/30 text-sm font-bold text-rose-300 text-center"
                >
                  🚨 Urgencias
                </a>
                <a
                  href="#galeria"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-3 rounded-xl bg-slate-800/80 text-sm font-medium text-slate-200 text-center hover:bg-slate-700"
                >
                  Galería
                </a>
                <a
                  href="#testimonios"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-3 rounded-xl bg-slate-800/80 text-sm font-medium text-slate-200 text-center hover:bg-slate-700"
                >
                  Opiniones
                </a>
                <a
                  href="#ubicacion"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-3 rounded-xl bg-slate-800/80 text-sm font-medium text-slate-200 text-center hover:bg-slate-700"
                >
                  Ubicación
                </a>
              </div>

              {/* Cursor style options on mobile */}
              <div className="pt-2 border-t border-slate-800">
                <div className="text-xs font-semibold text-slate-400 mb-2">
                  Estilo de Cursor / Efectos
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {cursorStylesList.map(item => (
                    <button
                      key={item.id}
                      onClick={() => onCursorStyleChange(item.id)}
                      className={`p-2 rounded-xl text-xs flex items-center justify-center gap-1.5 ${
                        cursorStyle === item.id
                          ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40 font-bold'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      <span>{item.icon}</span>
                      <span>{item.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-col gap-2">
                <a
                  href={CLINIC_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-center flex items-center justify-center gap-2 shadow-lg"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>WhatsApp Directo (949 305 060)</span>
                </a>
                <a
                  href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`}
                  className="w-full py-2.5 rounded-xl bg-slate-800 text-slate-200 font-semibold text-center flex items-center justify-center gap-2 border border-slate-700 text-xs"
                >
                  <Phone className="w-4 h-4 text-teal-400" />
                  <span>Llamada Telefónica Rápida</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
