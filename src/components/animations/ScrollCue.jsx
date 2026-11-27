import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePortfolio } from '../../context/PortfolioContext';

gsap.registerPlugin(ScrollTrigger);

export function ScrollCue({ label = 'Scroll to explore' }) {
  const barRef = useRef(null);
  const { state } = usePortfolio();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        barRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full py-3">
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-neutral-500 mb-2">
        <span>{label}</span>
        <span>Depth</span>
      </div>
      <div className="h-[2px]w-full bg-neutral-900/15 overflow-hidden">
        <div
          ref={barRef}
          style={{ backgroundColor: state.accentHex }}
          className="h-full w-full origin-left scale-x-0"
        />
      </div>
    </div>
  );
}