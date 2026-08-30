import { HeartPulse, MapPin, Phone, MessageCircle, Clock, ExternalLink, ShieldCheck } from 'lucide-react';
import { CLINIC_INFO } from '../data/veterinaryData';
import { playSoftPop } from '../utils/soundEffects';

interface FooterProps {
  onOpenBooking: () => void;
}

export default function Footer({ onOpenBooking }: FooterProps) {
  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-12 border-t border-slate-800/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Col 1: Brand info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-teal-500 to-emerald-400 p-0.5 shadow-lg">
                <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center">
                  <HeartPulse className="w-5 h-5 text-teal-400" />
                </div>
              </div>
              <div>
                <span className="text-lg font-black text-white block leading-tight">Mundo Animal</span>
                <span className="text-xs font-semibold text-teal-400 uppercase tracking-wide">Sede El Milagro</span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Hospital veterinario enfocado en diagnósticos certeros, cirugías seguras y atención de urgencia con trato compasivo para tus mascotas.
            </p>

            <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Atención Médica Veterinaria Certificada</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Navegación Rápida</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#inicio" className="hover:text-teal-300 transition">Inicio</a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-teal-300 transition">Servicios y Especialidades</a>
              </li>
              <li>
                <a href="#urgencias" className="text-rose-400 hover:text-rose-300 transition font-bold">Urgencias Médicas</a>
              </li>
              <li>
                <a href="#nosotros" className="hover:text-teal-300 transition">Sobre Nosotros</a>
              </li>
              <li>
                <a href="#galeria" className="hover:text-teal-300 transition">Galería del Hospital</a>
              </li>
              <li>
                <a href="#testimonios" className="hover:text-teal-300 transition">Opiniones de Clientes</a>
              </li>
              <li>
                <a href="#ubicacion" className="hover:text-teal-300 transition">Ubicación y Rutas GPS</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Hours & Emergency */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Horarios de Atención</h4>
            <div className="space-y-2 text-xs text-slate-400">
              <div>
                <span className="font-bold text-white block">Lunes a Sábado:</span>
                <span>8:00 AM - 12:00 AM (Medianoche)</span>
              </div>
              <div>
                <span className="font-bold text-white block">Domingos:</span>
                <span>9:00 AM - 8:00 PM</span>
              </div>
              <div className="p-2 rounded-xl bg-rose-950/30 border border-rose-500/30 text-rose-300 text-[11px] font-semibold">
                🚨 Urgencias activas durante todo el horario de atención
              </div>
            </div>
          </div>

          {/* Col 4: Contact info */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Contacto Directo</h4>
            <div className="space-y-2 text-xs">
              <a
                href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`}
                className="flex items-center gap-2 text-slate-300 hover:text-teal-300 transition"
              >
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <span>{CLINIC_INFO.phone}</span>
              </a>

              <a
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition font-bold"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp: {CLINIC_INFO.phone}</span>
              </a>

              <div className="flex items-start gap-2 text-slate-400 pt-1">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>{CLINIC_INFO.address}, Huanchaco, La Libertad</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} Hospital Veterinario Mundo Animal - Sede El Milagro. Todos los derechos reservados.
          </div>

          <div className="flex items-center gap-4">
            <a
              href={CLINIC_INFO.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-300 transition flex items-center gap-1"
            >
              <span>Ver en Google Maps</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
