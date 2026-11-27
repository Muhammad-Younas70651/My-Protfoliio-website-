import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { RevealLine } from '../../components/animations/RevealLine';
import { ScrollCue } from '../../components/animations/ScrollCue';
import { ActionButton } from '../../components/common/ActionButton';
import { SceneCanvas } from '../../components/3d/SceneCanvas';

export function HeroSection() {
  const { state } = usePortfolio();

  return (
    <section
      id="hero"
      className="max-w-6xl mx-auto px-6 pt-14 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
    >
      <div className="lg:col-span-7">
        <p className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-3">
          Frontend Engineer · React &amp; Interactive Web
        </p>

        <RevealLine>
          <h1 className="text-5xl sm:text-7xl font-black tracking-tighter leading-[0.95]">
            MUHAMMAD{' '}
            <span style={{ color: state.accentHex }}>YOUNAS</span>
          </h1>
        </RevealLine>

        <p className="mt-5 text-base sm:text-lg text-neutral-700 max-w-xl leading-relaxed">
          Building responsive, motion-driven web applications engineered with clean React hooks, explicit prop architecture, SOLID principles, and real-time 3D graphics.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <ActionButton
            label="Explore Projects"
            variant="primary"
            onClick={() =>
              document
                .getElementById('projects')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
          />
          <ActionButton
            label="GitHub Profile"
            variant="ghost"
            href="https://github.com/Muhammad-Younas70651"
          />
        </div>

        <div className="mt-10 max-w-sm">
          <ScrollCue label="Scroll to inspect" />
        </div>
      </div>

      <div className="lg:col-span-5 border border-neutral-900/20 bg-white/60">
        <SceneCanvas className="h-[380px]sm:h-[420px]w-full" />
      </div>
    </section>
  );
}