import { useEffect, useState, useRef } from 'react';
import { motion, useSpring, useMotionValue } from 'motion/react';
import { CursorStyle } from '../types';

interface CustomCursorProps {
  cursorStyle: CursorStyle;
  onStyleChange?: (style: CursorStyle) => void;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
}

export default function CustomCursor({ cursorStyle }: CustomCursorProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [hoverText, setHoverText] = useState<string | null>(null);
  const [particles, setParticles] = useState<Particle[]>([]);
  const particleIdRef = useRef(0);

  // Raw mouse coordinates
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth springs for outer cursor
  const springConfig = { damping: 25, stiffness: 250, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Trailing spring for fluid tail
  const trailSpringConfig = { damping: 35, stiffness: 180, mass: 0.8 };
  const trailX = useSpring(mouseX, trailSpringConfig);
  const trailY = useSpring(mouseY, trailSpringConfig);

  useEffect(() => {
    // Detect touch device
    const checkTouch = () => {
      const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      setIsTouchDevice(isTouch);
      if (!isTouch) {
        document.body.classList.add('custom-cursor-active');
      }
    };
    checkTouch();

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      // Add particles if trail style is active
      if (cursorStyle === 'trail' && Math.random() > 0.4) {
        const newParticle: Particle = {
          id: ++particleIdRef.current,
          x: e.clientX + (Math.random() * 8 - 4),
          y: e.clientY + (Math.random() * 8 - 4),
          size: Math.random() * 6 + 3
        };
        setParticles(prev => [...prev.slice(-12), newParticle]);
      }

      // Check element under cursor
      const target = e.target as HTMLElement | null;
      if (target) {
        const interactiveEl = target.closest('button, a, input, select, textarea, [role="button"], [data-cursor]');
        if (interactiveEl) {
          setIsPointer(true);
          const cursorAttr = interactiveEl.getAttribute('data-cursor');
          setHoverText(cursorAttr || null);
        } else {
          setIsPointer(false);
          setHoverText(null);
        }
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible, cursorStyle, mouseX, mouseY]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Particle trail */}
      {cursorStyle === 'trail' &&
        particles.map(p => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0.8, scale: 1 }}
            animate={{ opacity: 0, scale: 0.2 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="absolute rounded-full bg-teal-400"
            style={{
              left: p.x,
              top: p.y,
              width: p.size,
              height: p.size,
              transform: 'translate(-50%, -50%)',
              boxShadow: '0 0 10px rgba(45, 212, 191, 0.8)'
            }}
          />
        ))}

      {/* Style 1: Glow Ring & Core */}
      {cursorStyle === 'glow' && (
        <>
          {/* Outer glow ring */}
          <motion.div
            style={{
              x: smoothX,
              y: smoothY,
              translateX: '-50%',
              translateY: '-50%'
            }}
            animate={{
              width: isClicking ? 28 : isPointer ? 54 : 38,
              height: isClicking ? 28 : isPointer ? 54 : 38,
              borderColor: isPointer ? '#2dd4bf' : '#14b8a6',
              backgroundColor: isPointer ? 'rgba(45, 212, 191, 0.15)' : 'rgba(20, 184, 166, 0.05)',
              boxShadow: isPointer
                ? '0 0 25px 4px rgba(45, 212, 191, 0.5)'
                : '0 0 15px 1px rgba(20, 184, 166, 0.3)'
            }}
            transition={{ type: 'spring', damping: 20, stiffness: 350 }}
            className="fixed top-0 left-0 rounded-full border-2 border-teal-400 backdrop-blur-[1px] flex items-center justify-center"
          >
            {hoverText && (
              <span className="text-[9px] font-bold text-teal-200 uppercase tracking-widest px-1">
                {hoverText}
              </span>
            )}
          </motion.div>

          {/* Sharp Center Dot */}
          <motion.div
            style={{
              x: mouseX,
              y: mouseY,
              translateX: '-50%',
              translateY: '-50%'
            }}
            animate={{
              scale: isClicking ? 0.6 : isPointer ? 1.5 : 1,
              backgroundColor: isPointer ? '#5eead4' : '#ffffff'
            }}
            className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_8px_#ffffff]"
          />
        </>
      )}

      {/* Style 2: Veterinary Paw Print Cursor */}
      {cursorStyle === 'paw' && (
        <motion.div
          style={{
            x: smoothX,
            y: smoothY,
            translateX: '-50%',
            translateY: '-50%'
          }}
          animate={{
            scale: isClicking ? 0.8 : isPointer ? 1.35 : 1,
            rotate: isPointer ? 12 : 0
          }}
          transition={{ type: 'spring', damping: 18, stiffness: 300 }}
          className="fixed top-0 left-0 flex flex-col items-center justify-center filter drop-shadow-[0_0_12px_rgba(45,212,191,0.8)]"
        >
          {/* Paw Pads SVG */}
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" className="text-teal-400">
            {/* Top 4 toe beans */}
            <circle cx="6.5" cy="7" r="2.2" fill="currentColor" opacity="0.9" />
            <circle cx="10.5" cy="4.5" r="2.2" fill="currentColor" opacity="0.9" />
            <circle cx="14.5" cy="4.5" r="2.2" fill="currentColor" opacity="0.9" />
            <circle cx="18.5" cy="7" r="2.2" fill="currentColor" opacity="0.9" />
            {/* Main pad */}
            <path
              d="M7 13.5C7 10.5 9.5 9 12.5 9C15.5 9 18 10.5 18 13.5C18 16.5 16 19 12.5 19C9 19 7 16.5 7 13.5Z"
              fill={isPointer ? '#34d399' : '#2dd4bf'}
            />
          </svg>
          {hoverText && (
            <span className="text-[8px] font-bold text-emerald-300 bg-slate-900/90 px-1.5 py-0.5 rounded-full border border-teal-500/50 mt-1 whitespace-nowrap">
              {hoverText}
            </span>
          )}
        </motion.div>
      )}

      {/* Style 3: Minimal Precision Cursor */}
      {cursorStyle === 'minimal' && (
        <>
          <motion.div
            style={{
              x: mouseX,
              y: mouseY,
              translateX: '-50%',
              translateY: '-50%'
            }}
            animate={{
              scale: isClicking ? 0.7 : isPointer ? 1.6 : 1
            }}
            className="fixed top-0 left-0 w-3 h-3 rounded-full bg-teal-400 border border-white shadow-[0_0_12px_rgba(45,212,191,1)]"
          />
          <motion.div
            style={{
              x: smoothX,
              y: smoothY,
              translateX: '-50%',
              translateY: '-50%'
            }}
            animate={{
              scale: isPointer ? 1.4 : 1,
              opacity: isPointer ? 0.9 : 0.4
            }}
            className="fixed top-0 left-0 w-8 h-8 rounded-full border border-teal-300/60"
          />
        </>
      )}

      {/* Style 4: Fluid Magnetic Trail Cursor */}
      {cursorStyle === 'trail' && (
        <>
          <motion.div
            style={{
              x: trailX,
              y: trailY,
              translateX: '-50%',
              translateY: '-50%'
            }}
            animate={{
              scale: isPointer ? 1.5 : 1,
              backgroundColor: isPointer ? 'rgba(52, 211, 153, 0.3)' : 'rgba(45, 212, 191, 0.2)'
            }}
            className="fixed top-0 left-0 w-10 h-10 rounded-full border border-teal-300/80 backdrop-blur-[2px]"
          />
          <motion.div
            style={{
              x: mouseX,
              y: mouseY,
              translateX: '-50%',
              translateY: '-50%'
            }}
            className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-emerald-300 shadow-[0_0_10px_#34d399]"
          />
        </>
      )}
    </div>
  );
}
