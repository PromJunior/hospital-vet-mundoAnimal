import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Heart, 
  Stethoscope, 
  Clock, 
  MapPin, 
  ShieldCheck, 
  CheckCircle, 
  Sparkles,
  Award,
  Users,
  Building2,
  CalendarCheck
} from 'lucide-react';
import { CLINIC_INFO } from '../data/veterinaryData';
import { playSoftPop } from '../utils/soundEffects';

export default function AboutSection() {
  const [activeValueIndex, setActiveValueIndex] = useState(0);

  const coreValues = [
    {
      icon: 'Stethoscope',
      title: 'Diagnóstico Clínico Certero',
      desc: 'No adivinamos: evaluamos cada síntoma, análisis de sangre y ecografía para encontrar el origen exacto del problema de tu mascota.',
      tag: 'Precisión Médica'
    },
    {
      icon: 'Heart',
      title: 'Trato Humano y Empático',
      desc: 'Comprendemos que tu mascota es un miembro más de la familia. La cuidamos con ternura, paciencia y respeto en todo momento.',
      tag: 'Vocación Real'
    },
    {
      icon: 'Clock',
      title: 'Horario Extendido hasta 12:00 AM',
      desc: 'Los imprevistos ocurren a cualquier hora. Ofrecemos cobertura de Lunes a Sábado hasta la medianoche en la Sede El Milagro.',
      tag: 'Disponibilidad'
    },
    {
      icon: 'ShieldCheck',
      title: 'Quirófano e Higiene Estricta',
      desc: 'Protocolos de esterilización hospitalaria para prevenir infecciones y garantizar procedimientos seguros.',
      tag: 'Seguridad Quirúrgica'
    }
  ];

  return (
    <section id="nosotros" className="py-24 relative overflow-hidden bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Conoce Mundo Animal</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
              Compromiso, ciencia y devoción por la vida de tus animales
            </h2>

            <p className="text-slate-300 text-base leading-relaxed">
              El <strong className="text-white font-bold">Hospital Veterinario Mundo Animal - Sede El Milagro</strong> nació con la misión de acercar medicina veterinaria de nivel hospitalario a las familias de Huanchaco, El Milagro y Trujillo.
            </p>

            <p className="text-slate-400 text-sm leading-relaxed">
              Nuestro equipo médico cuenta con experiencia en manejo de casos clínicos complejos, emergencias agudas y tratamientos continuos para perros, gatos y especies menores.
            </p>

            {/* Interactive Value Cards */}
            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              {coreValues.map((val, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    setActiveValueIndex(idx);
                    playSoftPop(600 + idx * 50);
                  }}
                  data-cursor={val.title}
                  className={`p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                    activeValueIndex === idx
                      ? 'bg-teal-950/40 border-teal-500/50 shadow-[0_0_20px_rgba(20,184,166,0.2)]'
                      : 'bg-slate-950/50 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-teal-400">{val.tag}</span>
                    {activeValueIndex === idx && (
                      <span className="w-2 h-2 rounded-full bg-teal-400 animate-ping" />
                    )}
                  </div>
                  <h4 className="font-bold text-white text-sm mb-1">{val.title}</h4>
                  <p className="text-slate-400 text-xs leading-relaxed">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Key Metrics & Location Snapshot */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Main Info Card */}
            <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-slate-950 to-slate-900 border border-slate-700/80 shadow-2xl space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center font-bold">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base">Sede El Milagro</h3>
                    <p className="text-xs text-slate-400">Hospital Veterinario Mundo Animal</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Activo y Equipado
                </span>
              </div>

              {/* Highlights List */}
              <div className="space-y-4 text-sm text-slate-300">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                  <MapPin className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">Ubicación Estratégica</div>
                    <div className="text-xs text-slate-400">{CLINIC_INFO.address}, Huanchaco</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                  <Clock className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">Horarios de Atención</div>
                    <div className="text-xs text-slate-400">{CLINIC_INFO.schedule.weekdays}</div>
                    <div className="text-xs text-teal-300 font-semibold">{CLINIC_INFO.schedule.sunday}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                  <Award className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">Calificación y Confianza</div>
                    <div className="text-xs text-slate-400">4.3 / 5 estrellas en Google Maps con 151+ reseñas de dueños reales.</div>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Action */}
              <a
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="Hablar con Doctor"
                onClick={() => playSoftPop(800)}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg transition"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Hablar con el Equipo Médico por WhatsApp</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
