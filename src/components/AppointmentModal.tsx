import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Calendar, 
  Clock, 
  MessageCircle, 
  CheckCircle2, 
  Sparkles, 
  ShieldAlert, 
  Heart,
  Dog,
  Cat,
  HelpCircle,
  AlertTriangle
} from 'lucide-react';
import { AppointmentFormData } from '../types';
import { CLINIC_INFO, SERVICES } from '../data/veterinaryData';
import { playSoftPop, playSuccessChime } from '../utils/soundEffects';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
  initialUrgency?: 'normal' | 'alta' | 'emergencia';
}

export default function AppointmentModal({
  isOpen,
  onClose,
  preselectedService = '',
  initialUrgency = 'normal'
}: AppointmentModalProps) {
  const [formData, setFormData] = useState<AppointmentFormData>({
    ownerName: '',
    phone: '',
    petName: '',
    petType: 'perro',
    serviceType: preselectedService || 'Diagnóstico Clínico Avanzado',
    urgencyLevel: initialUrgency,
    preferredDate: '',
    preferredTime: 'Mañana (8:00 AM - 12:00 PM)',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setFormData(prev => ({ ...prev, serviceType: preselectedService }));
    }
    if (initialUrgency) {
      setFormData(prev => ({ ...prev, urgencyLevel: initialUrgency }));
    }
  }, [preselectedService, initialUrgency]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    playSuccessChime();

    // Format WhatsApp message
    const message = `*SOLICITUD DE CITA - HOSPITAL VETERINARIO MUNDO ANIMAL (SEDE EL MILAGRO)*
--------------------------------
👤 *Dueño:* ${formData.ownerName || 'Cliente'}
📞 *Teléfono:* ${formData.phone || 'No especificado'}
🐾 *Mascota:* ${formData.petName || 'Mascota'} (${formData.petType.toUpperCase()})
🩺 *Servicio:* ${formData.serviceType}
🚨 *Prioridad:* ${formData.urgencyLevel.toUpperCase()}
📅 *Fecha sugerida:* ${formData.preferredDate || 'Hoy / Lo antes posible'}
⏰ *Horario:* ${formData.preferredTime}
📝 *Síntomas/Notas:* ${formData.notes || 'Ninguna observación adicional'}
--------------------------------
Por favor confirmar disponibilidad.`;

    const waUrl = `https://wa.me/51949305060?text=${encodeURIComponent(message)}`;
    
    setSubmitted(true);

    // Open WhatsApp in new window
    setTimeout(() => {
      window.open(waUrl, '_blank');
    }, 800);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/85 backdrop-blur-md"
      />

      {/* Modal Box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-xl my-8 rounded-3xl bg-slate-900 border border-teal-500/40 p-6 sm:p-8 shadow-2xl z-10"
      >
        {/* Close Button */}
        <button
          onClick={() => {
            onClose();
            playSoftPop(500);
          }}
          data-cursor="Cerrar"
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            {/* Modal Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-teal-500/20 text-teal-400 flex items-center justify-center border border-teal-500/30">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-black text-white">Agendar Consulta Médica</h3>
                <p className="text-xs text-teal-300">Hospital Veterinario Mundo Animal • Sede El Milagro</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Pet Type Selector */}
              <div>
                <label className="block text-xs font-bold uppercase text-slate-300 mb-2">
                  Tipo de Mascota
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'perro', label: 'Perro', emoji: '🐶' },
                    { id: 'gato', label: 'Gato', emoji: '🐱' },
                    { id: 'otro', label: 'Otro / Exótico', emoji: '🐰' }
                  ].map(item => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setFormData({ ...formData, petType: item.id as any });
                        playSoftPop(650);
                      }}
                      data-cursor={item.label}
                      className={`p-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 border ${
                        formData.petType === item.id
                          ? 'bg-teal-500 text-slate-950 border-teal-400 font-extrabold shadow-md'
                          : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                      }`}
                    >
                      <span>{item.emoji}</span>
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Names row */}
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Tu Nombre Completo *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.ownerName}
                    onChange={e => setFormData({ ...formData, ownerName: e.target.value })}
                    placeholder="Ej: Juan Pérez"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-teal-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Nombre de tu Mascota *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.petName}
                    onChange={e => setFormData({ ...formData, petName: e.target.value })}
                    placeholder="Ej: Rocky / Luna"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-teal-400"
                  />
                </div>
              </div>

              {/* Phone & Urgency */}
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Teléfono / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="Ej: 949 305 060"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-teal-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Nivel de Urgencia
                  </label>
                  <select
                    value={formData.urgencyLevel}
                    onChange={e => setFormData({ ...formData, urgencyLevel: e.target.value as any })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-teal-400"
                  >
                    <option value="normal">🟢 Consulta Regular / Chequeo</option>
                    <option value="alta">🟡 Malestar Frecuente (Prioritaria)</option>
                    <option value="emergencia">🔴 Emergencia Inmediata</option>
                  </select>
                </div>
              </div>

              {/* Service Type */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Servicio Requerido
                </label>
                <select
                  value={formData.serviceType}
                  onChange={e => setFormData({ ...formData, serviceType: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-teal-400"
                >
                  {SERVICES.map(s => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="Consulta General de Rutina">Consulta General de Rutina</option>
                  <option value="Otro Motivo">Otro Motivo</option>
                </select>
              </div>

              {/* Date & Time Preferences */}
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Fecha de Preferencia
                  </label>
                  <input
                    type="date"
                    value={formData.preferredDate}
                    onChange={e => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-teal-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Horario Preferente
                  </label>
                  <select
                    value={formData.preferredTime}
                    onChange={e => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-teal-400"
                  >
                    <option value="Mañana (8:00 AM - 12:00 PM)">Mañana (8:00 AM - 12:00 PM)</option>
                    <option value="Tarde (12:00 PM - 6:00 PM)">Tarde (12:00 PM - 6:00 PM)</option>
                    <option value="Noche (6:00 PM - 12:00 AM)">Noche (6:00 PM - 12:00 AM)</option>
                    <option value="Lo antes posible (Urgencia)">Lo antes posible</option>
                  </select>
                </div>
              </div>

              {/* Symptoms notes */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Describe los síntomas o motivo de consulta
                </label>
                <textarea
                  rows={2}
                  value={formData.notes}
                  onChange={e => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Ej: Mi perrito no come desde ayer y tiene decaimiento..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-teal-400"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                data-cursor="Confirmar WhatsApp"
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-400 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(16,185,129,0.4)] transition"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Confirmar y Enviar Solicitud por WhatsApp</span>
              </button>
            </form>
          </div>
        ) : (
          /* Confirmation state */
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(16,185,129,0.5)]">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="text-2xl font-black text-white">¡Solicitud Generada con Éxito!</h3>
            
            <p className="text-slate-300 text-sm max-w-md mx-auto leading-relaxed">
              Hemos abierto tu WhatsApp con todos los datos organizados para que el equipo de <strong className="text-teal-300 font-bold">Mundo Animal (Sede El Milagro)</strong> te asigne tu turno de inmediato.
            </p>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-left text-xs space-y-1.5 text-slate-300 max-w-md mx-auto">
              <div className="flex justify-between"><span className="text-slate-500">Mascota:</span> <span className="font-bold text-white">{formData.petName} ({formData.petType})</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Servicio:</span> <span className="font-bold text-teal-300">{formData.serviceType}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Teléfono:</span> <span className="font-bold text-white">{formData.phone}</span></div>
            </div>

            <button
              onClick={handleReset}
              className="px-6 py-2.5 rounded-xl bg-slate-800 text-slate-200 hover:text-white font-bold text-xs border border-slate-700 transition"
            >
              Cerrar Ventana
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
