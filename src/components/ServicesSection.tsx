import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Stethoscope, 
  ShieldAlert, 
  Syringe, 
  Activity, 
  HeartPulse, 
  FileCheck2, 
  Clock, 
  ArrowRight, 
  Check, 
  X, 
  Sparkles,
  MessageCircle,
  HelpCircle
} from 'lucide-react';
import { SERVICES, CLINIC_INFO } from '../data/veterinaryData';
import { ServiceItem } from '../types';
import { playSoftPop } from '../utils/soundEffects';

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

export default function ServicesSection({ onSelectServiceForBooking }: ServicesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);

  const categories = [
    { id: 'all', label: 'Todos los Servicios' },
    { id: 'diagnostics', label: 'Diagnóstico & Análisis' },
    { id: 'emergency', label: 'Urgencias Médicas' },
    { id: 'clinical', label: 'Tratamientos Clínicos' },
    { id: 'surgery', label: 'Cirugías & Quirófano' },
    { id: 'preventive', label: 'Vacunas & Preventiva' }
  ];

  const filteredServices = selectedCategory === 'all'
    ? SERVICES
    : SERVICES.filter(s => s.category === selectedCategory);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Stethoscope': return <Stethoscope className="w-6 h-6 text-teal-400" />;
      case 'ShieldAlert': return <ShieldAlert className="w-6 h-6 text-rose-400" />;
      case 'Syringe': return <Syringe className="w-6 h-6 text-emerald-400" />;
      case 'Activity': return <Activity className="w-6 h-6 text-cyan-400" />;
      case 'HeartPulse': return <HeartPulse className="w-6 h-6 text-teal-400" />;
      case 'FileCheck2': return <FileCheck2 className="w-6 h-6 text-indigo-400" />;
      default: return <Stethoscope className="w-6 h-6 text-teal-400" />;
    }
  };

  return (
    <section id="servicios" className="py-24 relative overflow-hidden bg-slate-950/60 border-t border-slate-800/80">
      {/* Glow background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Servicios Especializados</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Cobertura médica completa para tus mascotas
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Protocolos clínicos rigurosos, atención con calidez y tecnología de diagnóstico para perros y gatos en Sede El Milagro.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 pt-4">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  playSoftPop(650);
                }}
                data-cursor={cat.label}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  selectedCategory === cat.id
                    ? 'bg-teal-500 text-slate-950 shadow-[0_0_20px_rgba(20,184,166,0.4)] font-bold scale-105'
                    : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredServices.map(service => (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-3xl p-6 bg-slate-900/70 hover:bg-slate-900 border border-slate-800 hover:border-teal-500/40 transition-all duration-300 flex flex-col justify-between shadow-lg hover:shadow-[0_10px_30px_rgba(20,184,166,0.15)]"
              >
                <div>
                  {/* Top Badge & Icon */}
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-13 h-13 rounded-2xl bg-slate-800/80 border border-slate-700 p-3 flex items-center justify-center group-hover:scale-110 group-hover:border-teal-500/50 transition duration-300">
                      {getServiceIcon(service.icon)}
                    </div>
                    {service.badge && (
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${
                        service.category === 'emergency'
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                          : 'bg-teal-500/15 text-teal-300 border-teal-500/30'
                      }`}>
                        {service.badge}
                      </span>
                    )}
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-teal-300 transition">
                    {service.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-5">
                    {service.description}
                  </p>

                  {/* Feature Highlights */}
                  <ul className="space-y-2 mb-6">
                    {service.highlights.slice(0, 3).map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                        <div className="w-4 h-4 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" />
                        </div>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer of Card */}
                <div className="pt-4 border-t border-slate-800/80 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-teal-400" />
                      {service.estimatedTime || 'Consulta flexible'}
                    </span>
                    <button
                      onClick={() => {
                        setActiveModalService(service);
                        playSoftPop(700);
                      }}
                      data-cursor="Ver Detalles"
                      className="text-teal-400 hover:text-teal-300 font-semibold underline underline-offset-4"
                    >
                      Más información
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        onSelectServiceForBooking(service.title);
                        playSoftPop(800);
                      }}
                      data-cursor="Agendar Cita"
                      className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-bold transition border border-slate-700 text-center"
                    >
                      Agendar Cita
                    </button>
                    <a
                      href={`https://wa.me/51949305060?text=${encodeURIComponent(service.whatsappMessage)}`}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="WhatsApp"
                      onClick={() => playSoftPop(850)}
                      className="py-2.5 px-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 hover:text-emerald-200 text-xs font-bold transition border border-emerald-500/40 text-center flex items-center justify-center gap-1"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {activeModalService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModalService(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg rounded-3xl bg-slate-900 border border-teal-500/40 p-6 sm:p-8 shadow-2xl z-10 space-y-6"
            >
              <button
                onClick={() => setActiveModalService(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-teal-500/20 border border-teal-500/40 flex items-center justify-center">
                  {getServiceIcon(activeModalService.icon)}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{activeModalService.title}</h3>
                  <span className="text-xs text-teal-300 font-medium">Hospital Veterinario Mundo Animal</span>
                </div>
              </div>

              <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
                <p>{activeModalService.longDescription}</p>
                
                <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/60 space-y-2.5">
                  <h4 className="text-xs font-bold text-teal-300 uppercase tracking-wider">Incluye este procedimiento:</h4>
                  {activeModalService.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-200">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <a
                  href={`https://wa.me/51949305060?text=${encodeURIComponent(activeModalService.whatsappMessage)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-center text-sm shadow-lg flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Consultar por WhatsApp</span>
                </a>
                <button
                  onClick={() => {
                    const title = activeModalService.title;
                    setActiveModalService(null);
                    onSelectServiceForBooking(title);
                  }}
                  className="flex-1 py-3 rounded-xl bg-teal-500 text-slate-950 font-bold text-center text-sm hover:bg-teal-400"
                >
                  Agendar Cita
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
