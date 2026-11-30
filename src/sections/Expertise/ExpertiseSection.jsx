import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';
import { RevealLine } from '../../components/animations/RevealLine';
import { TechPill } from '../../components/common/TechPill';

const EXPERTISE_PILLARS = [
  {
    index: '01',
    title: 'Frontend Architecture & React',
    description:
      'Scalable interfaces built with React.js, Next.js, JavaScript (ES6+), TypeScript, and Tailwind CSS using custom hooks, global state reducers, and clean component boundaries.',
    tools: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vite'],
  },
  {
    index: '02',
    title: 'Motion & Scroll Choreography',
    description:
      'Tactile UI transitions, masked text reveals, and scroll-linked progress cues powered by Framer Motion, GSAP ScrollTrigger, and Lenis smooth scrolling.',
    tools: ['Framer Motion', 'GSAP', 'ScrollTrigger', 'Lenis'],
  },
  {
    index: '03',
    title: 'Interactive 3D & WebGL',
    description:
      'Real-time 3D objects, pointer-driven parallax rigs, and dynamic material switching rendered at smooth frame rates via Three.js and React Three Fiber.',
    tools: ['Three.js', 'React Three Fiber', 'Drei', 'WebGL'],
  },
];

function Tilt3DExpertiseCard({ pillar, idx, accentHex }) {
  const cardRef = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const rotateX = useSpring(rawY, { stiffness: 220, damping: 22, mass: 0.6 });
  const rotateY = useSpring(rawX, { stiffness: 220, damping: 22, mass: 0.6 });

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(px * 11);
    rawY.set(-py * 11);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div style={{ perspective: '1100px' }} className="h-full">
      <motion.article
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        initial={{ opacity: 0, y: 22, rotateX: 8 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.5, delay: idx * 0.1 }}
        whileHover={{ y: -6 }}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
          boxShadow: `0 18px 34px -22px ${accentHex}55`,
        }}
        className="h-full border border-neutral-900/25 bg-white/85 backdrop-blur-xs p-6 flex flex-col justify-between transition-colors hover:border-neutral-950"
      >
        <div style={{ transform: 'translateZ(18px)' }}>
          <div className="flex items-center justify-between font-mono text-xs mb-4">
            <span style={{ color: accentHex }} className="font-bold">
              [{pillar.index}]
            </span>
            <span className="text-neutral-400">MODULE</span>
          </div>

          <h3 className="text-xl font-bold tracking-tight text-neutral-950">
            {pillar.title}
          </h3>

          <p className="mt-3 text-sm text-neutral-700 leading-relaxed">
            {pillar.description}
          </p>
        </div>

        <div
          style={{ transform: 'translateZ(24px)' }}
          className="mt-6 pt-4 border-t border-neutral-900/10 flex flex-wrap gap-2"
        >
          {pillar.tools.map((tool) => (
            <TechPill key={tool} label={tool} accentHex={accentHex} />
          ))}
        </div>
      </motion.article>
    </div>
  );
}

export function ExpertiseSection() {
  const { state } = usePortfolio();

  return (
    <section
      id="expertise"
      className="border-t border-neutral-900/20 py-24 px-6 max-w-6xl mx-auto"
    >
      <div className="mb-12">
        <p className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-2">
          02 / Capabilities
        </p>
        <RevealLine>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tighter">
            TECHNICAL EXPERTISE.
          </h2>
        </RevealLine>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {EXPERTISE_PILLARS.map((pillar, idx) => (
          <Tilt3DExpertiseCard
            key={pillar.index}
            pillar={pillar}
            idx={idx}
            accentHex={state.accentHex}
          />
        ))}
      </div>
    </section>
  );
}