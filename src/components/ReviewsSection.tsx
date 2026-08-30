import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Star, 
  Quote, 
  CheckCircle, 
  ExternalLink, 
  Sparkles, 
  Heart, 
  ShieldCheck,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { REVIEWS, CLINIC_INFO } from '../data/veterinaryData';
import { playSoftPop } from '../utils/soundEffects';

export default function ReviewsSection() {
  const [filterRating, setFilterRating] = useState<number>(0);

  const filteredReviews = filterRating === 0
    ? REVIEWS
    : REVIEWS.filter(r => r.rating === filterRating);

  return (
    <section id="testimonios" className="py-24 relative overflow-hidden bg-slate-900/90 border-t border-slate-800">
      {/* Background glow */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Star className="w-3.5 h-3.5 fill-amber-400" />
            <span>Opiniones Reales en Google Maps</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            La confianza de más de 150 familias
          </h2>

          {/* Rating Summary Card */}
          <div className="inline-flex flex-wrap items-center justify-center gap-3 p-3 rounded-2xl bg-slate-950/80 border border-slate-800 backdrop-blur-md">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-white font-extrabold text-lg">4.3 / 5</span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-300 text-sm font-medium">151 Reseñas Verificadas</span>
            <a
              href="https://www.google.com/maps/place/Hospital+Veterinario+Mundo+Animal+Sede+El+Milagro/@-8.0260748,-79.0667189,18z/data=!4m10!1m2!2m1!1sveterinaria!3m6!1s0x91ad3faa05d3040f:0xdb4aaf2a0e6a6b11!8m2!3d-8.0260748!4d-79.0643371"
              target="_blank"
              rel="noreferrer"
              data-cursor="Ver en Google"
              onClick={() => playSoftPop(700)}
              className="inline-flex items-center gap-1 text-xs text-teal-400 hover:text-teal-300 font-bold ml-2 underline underline-offset-4"
            >
              <span>Ver todas en Google</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map(review => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="rounded-3xl p-6 bg-slate-950/70 border border-slate-800 hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between shadow-lg relative group"
            >
              <div>
                {/* Top author & stars */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs text-slate-500">{review.date}</span>
                </div>

                {/* Content */}
                <p className="text-slate-300 text-sm leading-relaxed mb-6 italic relative">
                  <Quote className="w-6 h-6 text-teal-500/20 absolute -top-3 -left-2 -z-10" />
                  "{review.content}"
                </p>
              </div>

              {/* Author Details Footer */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-white text-sm">{review.author}</span>
                    <ShieldCheck className="w-4 h-4 text-teal-400" title="Reseña Verificada" />
                  </div>
                  <span className="text-[11px] text-slate-400 block">{review.badge}</span>
                </div>
                {review.petMentioned && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-teal-500/10 text-teal-300 border border-teal-500/20">
                    {review.petMentioned}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to leave a review */}
        <div className="mt-12 text-center">
          <a
            href="https://www.google.com/maps/place/Hospital+Veterinario+Mundo+Animal+Sede+El+Milagro/@-8.0260748,-79.0667189,18z/data=!4m10!1m2!2m1!1sveterinaria!3m6!1s0x91ad3faa05d3040f:0xdb4aaf2a0e6a6b11!8m2!3d-8.0260748!4d-79.0643371"
            target="_blank"
            rel="noreferrer"
            data-cursor="Dejar Reseña"
            onClick={() => playSoftPop(800)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-bold text-xs border border-slate-700 shadow-md transition"
          >
            <Star className="w-4 h-4 text-amber-400" />
            <span>¿Fuiste atendido en Mundo Animal? Déjanos tu opinión en Google</span>
            <ExternalLink className="w-3.5 h-3.5 text-teal-400" />
          </a>
        </div>

      </div>
    </section>
  );
}
