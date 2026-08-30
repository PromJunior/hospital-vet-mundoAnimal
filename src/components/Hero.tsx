import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, 
  Calendar, 
  ArrowRight, 
  Star, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  HeartHandshake, 
  Sparkles,
  Award,
  AlertTriangle,
  Stethoscope
} from 'lucide-react';
import { CLINIC_INFO } from '../data/veterinaryData';
import { playSoftPop } from '../utils/soundEffects';

interface HeroProps {
  onOpenBooking: () => void;
  onOpenEmergency: () => void;
}

export default function Hero({ onOpenBooking, onOpenEmergency }: HeroProps) {
  const [activeTab, setActiveTab] = useState<'perros' | 'gatos' | 'urgencias'>('perros');

  const tabsContent = {
    perros: {
      title: 'Medicina Canina Completa',
      desc: 'Descartes de parvovirus/distemper, traumatología, vacunación y cirugías seguras con recuperación rápida.',
      badge: 'Atención Canina',
      img: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&q=80&w=900'
    },
    gatos: {
      title: 'Cuidado y Protocolos Felinos Cat-Friendly',
      desc: 'Manejo suave sin estrés, tratamiento para infecciones renales, respiratorias y esterilizaciones seguras.',
      badge: 'Atención Felina',
      img: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=900'
    },
    urgencias: {
      title: 'Urgencias Médicas hasta la Medianoche',
      desc: 'Estabilización en cuadros críticos, envenenamientos, cesáreas de urgencia y fluidoterapia inmediata.',
      badge: 'Urgencias 12:00 AM',
      img: 'https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&q=80&w=900'
    }
  };

  return (
    <section id="inicio" className="relative min-h-[92vh] pt-32 pb-20 overflow-hidden flex items-center">
      {/* Background Animated Gradient Blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/3 -right-20 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 left-1/3 w-96 h-96 bg-cyan-600/15 rounded-full blur-3xl" />
        
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)`,
            backgroundSize: '32px 32px'
          }} 
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Value Proposition */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Pill Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-950/80 border border-teal-500/40 text-teal-300 text-xs sm:text-sm font-semibold backdrop-blur-md shadow-[0_0_15px_rgba(20,184,166,0.2)]"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Hospital Veterinario Certificado • Sede El Milagro</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]"
            >
              Salud, diagnóstico y{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-emerald-300 to-cyan-300">
                amor incondicional
              </span>{' '}
              para tu mascota
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed"
            >
              En <strong className="text-white font-bold">Mundo Animal (Sede El Milagro)</strong> brindamos atención médica integral, diagnósticos precisos, cirugías seguras y urgencias con el trato humano y dedicado que tus animales merecen.
            </motion.p>

            {/* CTA Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-3.5 justify-center lg:justify-start pt-2"
            >
              <button
                onClick={() => {
                  onOpenBooking();
                  playSoftPop(700);
                }}
                data-cursor="Agendar Consulta"
                className="relative group overflow-hidden inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-teal-500 via-emerald-500 to-teal-400 hover:from-teal-400 hover:to-emerald-400 text-slate-950 font-extrabold px-8 py-4 rounded-2xl shadow-[0_0_25px_rgba(20,184,166,0.45)] hover:shadow-[0_0_35px_rgba(45,212,191,0.7)] transition-all duration-300 text-base"
              >
                <Calendar className="w-5 h-5" />
                <span>Agendar Consulta Ahora</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#urgencias"
                onClick={() => playSoftPop(800)}
                data-cursor="Urgencias Médicas"
                className="inline-flex items-center justify-center gap-2.5 bg-rose-950/40 hover:bg-rose-900/50 text-rose-200 hover:text-white font-bold px-7 py-4 rounded-2xl border border-rose-500/40 backdrop-blur-md transition-all duration-300 text-base shadow-[0_0_20px_rgba(244,63,94,0.2)]"
              >
                <AlertTriangle className="w-5 h-5 text-rose-400 animate-pulse" />
                <span>¿Tienes una Urgencia?</span>
              </a>
            </motion.div>

            {/* Trust Indicators / Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-slate-800/80 text-left"
            >
              <div className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-900/40 border border-slate-800">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
                  <Star className="w-4 h-4 fill-amber-400" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white leading-tight">4.3 / 5.0</div>
                  <div className="text-[11px] text-slate-400">151+ reseñas Google</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-900/40 border border-slate-800">
                <div className="p-2 rounded-lg bg-teal-500/10 text-teal-400">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white leading-tight">Hasta 12:00 AM</div>
                  <div className="text-[11px] text-slate-400">Lun a Sáb extendido</div>
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1 flex items-center gap-2.5 p-2 rounded-xl bg-slate-900/40 border border-slate-800">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white leading-tight">Av Miguel Grau 811</div>
                  <div className="text-[11px] text-slate-400">Huanchaco, La Libertad</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive Interactive Showcase Card */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative rounded-3xl p-1 bg-gradient-to-b from-teal-500/30 via-slate-800/50 to-slate-900/90 shadow-[0_0_50px_rgba(0,0,0,0.6)]"
            >
              {/* Outer Card Glass Container */}
              <div className="rounded-[22px] bg-slate-900/90 backdrop-blur-xl border border-slate-700/60 p-5 sm:p-6 space-y-5">
                
                {/* Header of the Card with Tabs */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <Stethoscope className="w-5 h-5 text-teal-400" />
                    <span className="font-bold text-sm text-white">Especialidades Médicas</span>
                  </div>
                  <span className="text-xs text-emerald-400 font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                    Sede El Milagro
                  </span>
                </div>

                {/* Interactive Category Selector Pills */}
                <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-800/80 border border-slate-700/60">
                  {(['perros', 'gatos', 'urgencias'] as const).map(tab => (
                    <button
                      key={tab}
                      onClick={() => {
                        setActiveTab(tab);
                        playSoftPop( tab === 'urgencias' ? 800 : 650);
                      }}
                      data-cursor={tab.toUpperCase()}
                      className={`py-2 px-2 rounded-lg text-xs font-bold transition duration-200 capitalize ${
                        activeTab === tab
                          ? tab === 'urgencias'
                            ? 'bg-rose-500 text-white shadow-md'
                            : 'bg-teal-500 text-slate-950 shadow-md font-extrabold'
                          : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                      }`}
                    >
                      {tab === 'perros' && '🐶 Perros'}
                      {tab === 'gatos' && '🐱 Gatos'}
                      {tab === 'urgencias' && '🚨 Urgencia'}
                    </button>
                  ))}
                </div>

                {/* Image and Dynamic Content */}
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-950 border border-slate-800 group">
                  <img
                    src={tabsContent[activeTab].img}
                    alt={tabsContent[activeTab].title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                  
                  {/* Floating badge inside image */}
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-900/90 text-teal-300 border border-teal-500/40 backdrop-blur-md">
                      {tabsContent[activeTab].badge}
                    </span>
                  </div>

                  {/* Floating text content at bottom */}
                  <div className="absolute bottom-3 left-3 right-3 p-3.5 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-700/60">
                    <h3 className="text-sm font-bold text-white flex items-center gap-1.5 mb-1">
                      <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                      <span>{tabsContent[activeTab].title}</span>
                    </h3>
                    <p className="text-xs text-slate-300 leading-snug">
                      {tabsContent[activeTab].desc}
                    </p>
                  </div>
                </div>

                {/* Direct Action trigger */}
                <button
                  onClick={() => {
                    onOpenBooking();
                    playSoftPop(750);
                  }}
                  data-cursor="Consultar Servicio"
                  className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700/80 border border-teal-500/30 text-teal-300 hover:text-white font-bold text-xs flex items-center justify-center gap-2 transition duration-200"
                >
                  <Sparkles className="w-4 h-4 text-teal-400" />
                  <span>Consultar disponibilidad para {activeTab}</span>
                </button>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
