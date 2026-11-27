import React from 'react';
import { motion } from 'framer-motion';
import profileImg from '../../assets/images/profile.jpg';
import { usePortfolio } from '../../context/PortfolioContext';
import { RevealLine } from '../../components/animations/RevealLine';

export function AboutSection() {
  const { state } = usePortfolio();

  return (
    <section
      id="about"
      className="border-t border-neutral-900/20 py-24 px-6 max-w-6xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Profile Image Frame */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex justify-center lg:justify-start"
        >
          <div
            style={{ borderColor: state.accentHex }}
            className="w-full max-w-sm border-2 bg-white/80 p-3 shadow-sm"
          >
            <div className="overflow-hidden bg-neutral-200">
              <img
                src={profileImg}
                alt="Muhammad Younas"
                className="w-full aspect-square object-cover object-top grayscale hover:grayscale-0 hover:scale-105 transition-all duration-500"
              />
            </div>

            <div className="pt-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-neutral-600">
              <span>FIG. 01 // M. YOUNAS</span>
              <span style={{ color: state.accentHex }} className="font-bold">
                ● AVAILABLE
              </span>
            </div>
          </div>
        </motion.div>

        {/* Bio & Engineering Philosophy */}
        <div className="lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-2">
            01 / About &amp; Architecture
          </p>
          <RevealLine>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tighter">
              CODE THAT MOVES WITH PURPOSE.
            </h2>
          </RevealLine>

          <p className="mt-5 text-neutral-700 leading-relaxed">
            I am a Frontend Developer focused on crafting fast, interactive React applications. Rather than treating animation as decoration, I structure every interface around predictable state flow, custom hooks, and SOLID component boundaries.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-neutral-900/15 pt-6">
            <div>
              <span className="font-mono text-xs uppercase text-neutral-500">
                Core Focus
              </span>
              <p className="font-bold text-neutral-950 mt-1">
                React.js, JavaScript (ES6+), Tailwind CSS &amp; Three.js
              </p>
            </div>
            <div>
              <span className="font-mono text-xs uppercase text-neutral-500">
                Engineering Standard
              </span>
              <p className="font-bold text-neutral-950 mt-1">
                SOLID Architecture, Custom Hooks &amp; Modular UI
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}