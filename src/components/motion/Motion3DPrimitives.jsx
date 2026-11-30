import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { useTheme } from '../../context/ThemeContext';

const PARTICLES = [
  { id: 1, left: '8%', top: '16%', size: 6, duration: 7.5, delay: 0 },
  { id: 2, left: '22%', top: '68%', size: 4, duration: 9.0, delay: 0.8 },
  { id: 3, left: '37%', top: '28%', size: 8, duration: 8.2, delay: 1.4 },
  { id: 4, left: '54%', top: '78%', size: 5, duration: 10.2, delay: 0.4 },
  { id: 5, left: '68%', top: '22%', size: 7, duration: 8.8, delay: 1.9 },
  { id: 6, left: '82%', top: '58%', size: 5, duration: 7.9, delay: 1.1 },
  { id: 7, left: '91%', top: '34%', size: 9, duration: 9.6, delay: 0.6 },
  { id: 8, left: '15%', top: '86%', size: 6, duration: 8.4, delay: 1.6 },
];

export function Ambient3DCanvas() {
  const { isDark } = useTheme();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 24 });

  const { scrollYProgress } = useScroll();
  const parallaxSlow = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const parallaxFast = useTransform(scrollYProgress, [0, 1], [0, -260]);
  const worldRotate = useTransform(scrollYProgress, [0, 1], [0, 28]);

  const handleMouseMove = (e) => {
    if (typeof window === 'undefined') return;
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    mouseX.set(nx * 28);
    mouseY.set(ny * 28);
  };

  const orb1X = useTransform(smoothX, (v) => v * 1.2);
  const orb1Y = useTransform(smoothY, (v) => v * 1.2);
  const orb2X = useTransform(smoothX, (v) => v * -1.5);
  const orb2Y = useTransform(smoothY, (v) => v * -1.1);
  const cubeRotateX = useTransform(smoothY, (v) => -v * 1.1);
  const cubeRotateY = useTransform(smoothX, (v) => v * 1.3);

  return (
    <div
      onMouseMove={handleMouseMove}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden scene-3d cyber-grid-bg"
    >
      <motion.div
        style={{ x: orb1X, y: orb1Y, translateY: parallaxSlow }}
        className="absolute -top-28 -left-24 h-96 w-96 rounded-full blur-3xl transition-colors duration-500"
        animate={{
          background: isDark
            ? 'radial-gradient(circle, rgba(59,130,246,0.28) 0%, rgba(34,211,238,0.06) 55%, transparent 75%)'
            : 'radial-gradient(circle, rgba(29,78,216,0.16) 0%, rgba(2,132,199,0.06) 55%, transparent 75%)',
        }}
      />
      <motion.div
        style={{ x: orb2X, y: orb2Y, translateY: parallaxFast }}
        className="absolute top-1/3 -right-28 h-[28rem]w-[28rem] rounded-full blur-3xl transition-colors duration-500"
        animate={{
          background: isDark
            ? 'radial-gradient(circle, rgba(34,211,238,0.2) 0%, rgba(59,130,246,0.08) 55%, transparent 75%)'
            : 'radial-gradient(circle, rgba(2,132,199,0.14) 0%, rgba(29,78,216,0.05) 55%, transparent 75%)',
        }}
      />

      <motion.div
        style={{
          x: smoothX,
          y: parallaxSlow,
          rotateX: cubeRotateX,
          rotateY: cubeRotateY,
          rotateZ: worldRotate,
        }}
        animate={{ rotate: [0, 360] }}
        transition={{ repeat: Infinity, duration: 48, ease: 'linear' }}
        className="hidden md:block absolute top-28 right-[10%] h-36 w-36 preserve-3d opacity-55"
      >
        <div
          className="absolute inset-0 rounded-2xl border"
          style={{
            borderColor: isDark ? 'rgba(56, 189, 248, 0.35)' : 'rgba(29, 78, 216, 0.25)',
            transform: 'translateZ(36px)',
            boxShadow: isDark
              ? '0 0 25px rgba(56,189,248,0.15)'
              : '0 12px 24px rgba(29,78,216,0.08)',
          }}
        />
        <div
          className="absolute inset-4 rounded-xl border"
          style={{
            borderColor: isDark ? 'rgba(34, 211, 238, 0.28)' : 'rgba(2, 132, 199, 0.22)',
            transform: 'rotateY(45deg) translateZ(18px)',
          }}
        />
      </motion.div>

      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          style={{
            position: 'absolute',
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            translateY: parallaxSlow,
            backgroundColor: 'var(--particle-color)',
            boxShadow: isDark
              ? '0 0 12px var(--accent-glow)'
              : '0 4px 10px var(--accent-glow)',
          }}
          animate={{
            y: [-14, 14, -14],
            x: [-8, 8, -8],
            scale: [1, 1.25, 1],
            opacity: [0.45, 0.9, 0.45],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeInOut',
          }}
          className="rounded-full"
        />
      ))}
    </div>
  );
}

export function Card3DTilt({
  children,
  className = '',
  maxTilt = 10,
  delay = 0,
}) {
  const ref = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const rotateX = useSpring(rawY, { stiffness: 210, damping: 22, mass: 0.65 });
  const rotateY = useSpring(rawX, { stiffness: 210, damping: 22, mass: 0.65 });

  const handlePointerMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(px * maxTilt * 2);
    rawY.set(-py * maxTilt * 2);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div className="scene-3d h-full">
      <motion.div
        ref={ref}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        initial={{ opacity: 0, y: 28, rotateX: 8, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ y: -6, scale: 1.012 }}
        style={{ rotateX, rotateY }}
        className={`glass-3d-card preserve-3d rounded-2xl ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function Section3DTransition({ children, id, className = '' }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const depthShift = useTransform(scrollYProgress, [0, 0.5, 1], [24, 0, -24]);

  return (
    <motion.section
      ref={sectionRef}
      id={id}
      style={{ y: depthShift }}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`relative z-10 ${className}`}
    >
      {children}
    </motion.section>
  );
}