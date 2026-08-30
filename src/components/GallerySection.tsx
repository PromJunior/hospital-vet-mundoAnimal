import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Images, 
  Eye, 
  X, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight,
  ZoomIn
} from 'lucide-react';
import { GALLERY_ITEMS } from '../data/veterinaryData';
import { GalleryItem } from '../types';
import { playSoftPop } from '../utils/soundEffects';

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeLightbox, setActiveLightbox] = useState<GalleryItem | null>(null);

  const categories = [
    { id: 'all', label: 'Todo' },
    { id: 'pacientes', label: 'Nuestros Pacientes' },
    { id: 'instalaciones', label: 'Instalaciones' },
    { id: 'cirugias', label: 'Quirófano' },
    { id: 'tratamientos', label: 'Tratamientos' }
  ];

  const filteredItems = activeCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeCategory);

  const handleNextLightbox = () => {
    if (!activeLightbox) return;
    const currentIndex = filteredItems.findIndex(i => i.id === activeLightbox.id);
    const nextIndex = (currentIndex + 1) % filteredItems.length;
    setActiveLightbox(filteredItems[nextIndex]);
    playSoftPop(700);
  };

  const handlePrevLightbox = () => {
    if (!activeLightbox) return;
    const currentIndex = filteredItems.findIndex(i => i.id === activeLightbox.id);
    const prevIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    setActiveLightbox(filteredItems[prevIndex]);
    playSoftPop(700);
  };

  return (
    <section id="galeria" className="py-24 relative overflow-hidden bg-slate-950 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-bold uppercase tracking-wider">
              <Images className="w-3.5 h-3.5" />
              <span>Galería Visual</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Instalaciones & Pacientes Felices
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-xl">
              Conoce nuestro entorno de trabajo, instrumental y los momentos de recuperación de nuestros pequeños pacientes en Sede El Milagro.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-1.5 p-1 rounded-2xl bg-slate-900 border border-slate-800">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  playSoftPop(650);
                }}
                data-cursor={cat.label}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition duration-200 ${
                  activeCategory === cat.id
                    ? 'bg-teal-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredItems.map(item => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                onClick={() => {
                  setActiveLightbox(item);
                  playSoftPop(800);
                }}
                data-cursor="Ver Foto"
                className="group relative rounded-3xl overflow-hidden aspect-[4/3] bg-slate-900 border border-slate-800 hover:border-teal-500/50 cursor-pointer shadow-lg transition duration-300"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = item.fallbackUrl;
                  }}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-slate-900/90 text-teal-300 border border-teal-500/30 backdrop-blur-md">
                    {item.tag}
                  </span>
                </div>

                {/* Zoom icon button */}
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-900/80 border border-slate-700 text-teal-300 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4" />
                </div>

                {/* Bottom text */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-bold text-sm mb-1 group-hover:text-teal-300 transition">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeLightbox && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveLightbox(null)}
              className="absolute inset-0 bg-slate-950/90 backdrop-blur-xl"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative max-w-4xl w-full bg-slate-900 border border-teal-500/30 rounded-3xl overflow-hidden shadow-2xl z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveLightbox(null)}
                className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-slate-950/80 text-white hover:text-teal-300 border border-slate-700"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Navigation Arrows */}
              <button
                onClick={handlePrevLightbox}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-slate-950/80 text-white hover:text-teal-300 border border-slate-700"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNextLightbox}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-slate-950/80 text-white hover:text-teal-300 border border-slate-700"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Image */}
              <div className="relative aspect-[16/10] bg-black">
                <img
                  src={activeLightbox.imageUrl}
                  alt={activeLightbox.title}
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = activeLightbox.fallbackUrl;
                  }}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Caption */}
              <div className="p-6 bg-slate-900 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <span className="text-xs font-bold text-teal-400 uppercase tracking-wider block mb-1">
                    {activeLightbox.tag}
                  </span>
                  <h3 className="text-lg font-bold text-white">{activeLightbox.title}</h3>
                  <p className="text-xs text-slate-400 mt-1">{activeLightbox.description}</p>
                </div>

                <a
                  href={`https://wa.me/51949305060?text=${encodeURIComponent(`Hola, vi en su galería la foto de "${activeLightbox.title}" y quisiera consultar.`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-teal-500 text-slate-950 font-bold text-xs hover:bg-teal-400 whitespace-nowrap shadow-md"
                >
                  Consultar sobre este servicio
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
