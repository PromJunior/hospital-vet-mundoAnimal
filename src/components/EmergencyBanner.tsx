import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  AlertOctagon, 
  PhoneCall, 
  MessageCircle, 
  MapPin, 
  CheckCircle2, 
  ArrowRight, 
  Clock, 
  HeartCrack,
  Flame,
  Activity,
  Sparkles
} from 'lucide-react';
import { CLINIC_INFO } from '../data/veterinaryData';
import { playSoftPop } from '../utils/soundEffects';

interface EmergencyBannerProps {
  onOpenBooking: (urgency: 'emergencia') => void;
}

export default function EmergencyBanner({ onOpenBooking }: EmergencyBannerProps) {
  const [selectedEmergencySymptom, setSelectedEmergencySymptom] = useState<string | null>(null);

  const emergencyCases = [
    { id: 'intoxicacion', label: 'Intoxicación o Envenenamiento', icon: '🧪', urgentMsg: 'URGENCIA: Mi mascota presenta síntomas de intoxicación/envenenamiento y requiero atención inmediata.' },
    { id: 'trauma', label: 'Atropello o Golpe Fuerte', icon: '💥', urgentMsg: 'URGENCIA: Mi mascota sufrió un atropello/caída grave y necesita auxilio inmediato.' },
    { id: 'respiracion', label: 'Dificultad Severa para Respirar', icon: '🫁', urgentMsg: 'URGENCIA: Mi mascota tiene asfixia o dificultad respiratoria aguda.' },
    { id: 'convulsion', label: 'Convulsiones o Desmayo', icon: '⚡', urgentMsg: 'URGENCIA: Mi mascota está convulsionando o perdió el conocimiento.' },
    { id: 'sangrado', label: 'Hemorragia o Vómito con Sangre', icon: '🩸', urgentMsg: 'URGENCIA: Mi mascota presenta sangrado activo o vómito/diarrea hemorrágica.' },
    { id: 'parto', label: 'Complicación en Parto / Cesárea', icon: '🐾', urgentMsg: 'URGENCIA: Mi perrita/gatita tiene trabajo de parto complicado y no puede dar a luz.' }
  ];

  return (
    <section id="urgencias" className="py-16 relative overflow-hidden bg-gradient-to-br from-rose-950 via-slate-900 to-slate-950 border-y border-rose-500/30">
      {/* Background Pulse Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-slate-900/90 border border-rose-500/40 rounded-3xl p-6 sm:p-10 shadow-[0_0_50px_rgba(244,63,94,0.15)] backdrop-blur-xl">
          
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* Left Info Column */}
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 text-xs font-black uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-rose-400 animate-ping" />
                <span>Atención de Urgencia • Sede El Milagro</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                ¿Tu mascota está en situación crítica?
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                No pierdas minutos valiosos. Atendemos casos agudos de Lunes a Sábado hasta las <strong className="text-rose-300 font-bold">12:00 AM (Medianoche)</strong> y Domingos con horario extendido. Contamos con oxigenoterapia, suero endovenoso y medicación inmediata.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`}
                  data-cursor="Llamar Urgencia"
                  onClick={() => playSoftPop(900)}
                  className="inline-flex items-center gap-2.5 bg-rose-600 hover:bg-rose-500 text-white font-extrabold px-6 py-3.5 rounded-2xl shadow-[0_0_25px_rgba(225,29,72,0.5)] transition duration-200 text-sm"
                >
                  <PhoneCall className="w-5 h-5 animate-bounce" />
                  <span>Llamar al {CLINIC_INFO.phone}</span>
                </a>

                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="Ver Ruta GPS"
                  onClick={() => playSoftPop(700)}
                  className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold px-5 py-3.5 rounded-2xl border border-slate-700 transition duration-200 text-sm"
                >
                  <MapPin className="w-4 h-4 text-rose-400" />
                  <span>Ruta GPS: Av. Miguel Grau 811</span>
                </a>
              </div>
            </div>

            {/* Right: Interactive Emergency Symptom Triage Box */}
            <div className="lg:col-span-6 bg-slate-950/80 rounded-2xl border border-slate-800 p-5 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="text-xs font-bold uppercase text-rose-300 tracking-wider flex items-center gap-1.5">
                  <AlertOctagon className="w-4 h-4 text-rose-400" />
                  Triaje Rápido: Selecciona el cuadro clínico
                </span>
                <span className="text-[11px] text-slate-400">Respuesta inmediata</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {emergencyCases.map(ec => (
                  <button
                    key={ec.id}
                    onClick={() => {
                      setSelectedEmergencySymptom(ec.id);
                      playSoftPop(850);
                    }}
                    data-cursor={ec.label}
                    className={`p-3 rounded-xl text-left text-xs font-semibold transition border flex items-center gap-2.5 ${
                      selectedEmergencySymptom === ec.id
                        ? 'bg-rose-500/20 border-rose-500 text-white shadow-md'
                        : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    <span className="text-base">{ec.icon}</span>
                    <span className="leading-tight">{ec.label}</span>
                  </button>
                ))}
              </div>

              {/* Action for selected symptom */}
              {selectedEmergencySymptom ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3.5 rounded-xl bg-rose-950/40 border border-rose-500/40 space-y-2"
                >
                  <p className="text-xs text-rose-200 font-medium">
                    {emergencyCases.find(e => e.id === selectedEmergencySymptom)?.urgentMsg}
                  </p>
                  <a
                    href={`https://wa.me/51949305060?text=${encodeURIComponent(
                      emergencyCases.find(e => e.id === selectedEmergencySymptom)?.urgentMsg || ''
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="Enviar WhatsApp Urgencia"
                    className="w-full py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Enviar Alerta por WhatsApp al Doctor</span>
                  </a>
                </motion.div>
              ) : (
                <div className="text-center py-2 text-xs text-slate-400 italic">
                  💡 Haz clic en el síntoma de tu mascota para activar el protocolo de urgencia.
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
