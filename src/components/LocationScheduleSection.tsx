import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  MapPin, 
  Phone, 
  Clock, 
  Navigation, 
  Copy, 
  Check, 
  ExternalLink, 
  Sparkles, 
  Compass,
  AlertCircle
} from 'lucide-react';
import { CLINIC_INFO } from '../data/veterinaryData';
import { playSoftPop } from '../utils/soundEffects';

export default function LocationScheduleSection() {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    playSoftPop(900);
    setTimeout(() => setCopiedText(null), 2500);
  };

  const scheduleDays = [
    { day: 'Lunes a Viernes', hours: '8:00 AM - 12:00 AM (Medianoche)', badge: 'Horario Extendido', isToday: true },
    { day: 'Sábado', hours: '8:00 AM - 12:00 AM (Medianoche)', badge: 'Atención Completa', isToday: false },
    { day: 'Domingo', hours: '9:00 AM - 8:00 PM', badge: 'Atención Dominical', isToday: false }
  ];

  return (
    <section id="ubicacion" className="py-24 relative overflow-hidden bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-bold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>¿Cómo Llegar?</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Sede El Milagro • Huanchaco
          </h2>
          <p className="text-slate-400 text-base">
            Ubicados estratégicamente sobre la Av. Miguel Grau para atender emergencias y consultas en toda la zona norte de Trujillo.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Direct Info & Schedule */}
          <div className="lg:col-span-5 space-y-5 flex flex-col justify-between">
            
            {/* Address Card */}
            <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-4 shadow-xl">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-teal-500/20 text-teal-400 flex items-center justify-center">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base">Dirección Principal</h3>
                    <p className="text-xs text-slate-400">Sede El Milagro</p>
                  </div>
                </div>

                <button
                  onClick={() => handleCopy(CLINIC_INFO.address, 'address')}
                  data-cursor="Copiar Dirección"
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-teal-300 transition text-xs flex items-center gap-1"
                  title="Copiar dirección"
                >
                  {copiedText === 'address' ? (
                    <span className="flex items-center gap-1 text-emerald-400 font-bold">
                      <Check className="w-3.5 h-3.5" /> Copiado
                    </span>
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="text-sm text-slate-200 font-semibold leading-relaxed">
                {CLINIC_INFO.address}
                <div className="text-xs font-normal text-slate-400 mt-1">
                  Huanchaco 13014, La Libertad, Perú (Plus Code: {CLINIC_INFO.plusCode})
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="Abrir Google Maps"
                  onClick={() => playSoftPop(800)}
                  className="py-2.5 px-3 rounded-xl bg-teal-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-teal-400 transition"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Google Maps</span>
                </a>
                <a
                  href={CLINIC_INFO.wazeUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="Abrir Waze"
                  onClick={() => playSoftPop(800)}
                  className="py-2.5 px-3 rounded-xl bg-slate-800 text-slate-200 hover:text-white font-bold text-xs flex items-center justify-center gap-1.5 border border-slate-700 transition"
                >
                  <Navigation className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Waze</span>
                </a>
              </div>
            </div>

            {/* Schedule Card */}
            <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-4 shadow-xl">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-base">Horarios de Atención</h3>
                  <p className="text-xs text-emerald-400 font-semibold">Atención de Lunes a Domingo</p>
                </div>
              </div>

              <div className="space-y-2.5">
                {scheduleDays.map((sch, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between text-xs"
                  >
                    <div>
                      <span className="font-bold text-white block">{sch.day}</span>
                      <span className="text-slate-400">{sch.hours}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-teal-500/10 text-teal-300 border border-teal-500/20 text-[10px] font-bold">
                      {sch.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Telephone contact card */}
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-teal-400" />
                <div>
                  <span className="text-xs text-slate-400 block">Teléfono de guardia:</span>
                  <span className="text-sm font-bold text-white">{CLINIC_INFO.phone}</span>
                </div>
              </div>
              <button
                onClick={() => handleCopy(CLINIC_INFO.phone.replace(/\s/g, ''), 'phone')}
                data-cursor="Copiar Número"
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-teal-300 transition"
              >
                {copiedText === 'phone' ? '¡Copiado!' : 'Copiar'}
              </button>
            </div>

          </div>

          {/* Right Column: Google Maps Interactive Embed */}
          <div className="lg:col-span-7 relative min-h-[420px] rounded-3xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-900">
            <iframe
              title="Ubicación Hospital Veterinario Mundo Animal Sede El Milagro"
              src="https://maps.google.com/maps?q=-8.0260748,-79.0643371&z=16&output=embed"
              className="w-full h-full min-h-[440px] border-0"
              allowFullScreen
              loading="lazy"
            />

            {/* Floating Top GPS Badge */}
            <div className="absolute top-4 left-4 right-4 sm:right-auto p-3.5 rounded-2xl bg-slate-950/90 backdrop-blur-md border border-slate-700/80 shadow-2xl flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
              <div>
                <div className="text-xs font-bold text-white">Hospital Veterinario Mundo Animal</div>
                <div className="text-[11px] text-slate-400">Av. Miguel Grau 811 • Sede El Milagro</div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
