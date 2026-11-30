import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCE_DATA } from '../../data/experienceData';
import { usePortfolio } from '../../context/PortfolioContext';
import { RevealLine } from '../../components/animations/RevealLine';
import { TechPill } from '../../components/common/TechPill';

export function ExperienceSection() {
  const { state } = usePortfolio();

  return (
    <section
      id="experience"
      className="border-t border-neutral-900/20 py-24 px-6 max-w-6xl mx-auto"
    >
      <div className="mb-12">
        <p className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-2">
          04 / Career Timeline
        </p>
        <RevealLine>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tighter">
            EXPERIENCE &amp; ROLES.
          </h2>
        </RevealLine>
      </div>

      <div className="space-y-6" style={{ perspective: '1200px' }}>
        {EXPERIENCE_DATA.map((item, idx) => (
          <motion.article
            key={item.id || `${item.company}-${idx}`}
            initial={{ opacity: 0, y: 20, rotateX: 6 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            whileHover={{
              y: -4,
              rotateY: idx % 2 === 0 ? 1.5 : -1.5,
              boxShadow: `0 18px 34px -22px ${state.accentHex}55`,
            }}
            style={{ transformStyle: 'preserve-3d' }}
            className="border border-neutral-900/25 bg-white/85 backdrop-blur-xs p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 transition-colors hover:border-neutral-950"
          >
            <div className="md:col-span-4" style={{ transform: 'translateZ(14px)' }}>
              <span
                style={{ color: state.accentHex }}
                className="font-mono text-xs uppercase tracking-wider font-bold"
              >
                {item.period || item.duration}
              </span>
              <h3 className="text-xl font-bold text-neutral-950 mt-1">
                {item.role || item.title}
              </h3>
              <p className="font-mono text-xs text-neutral-600 mt-1">
                {item.company}
                {item.location ? ` · ${item.location}` : ''}
              </p>
            </div>

            <div className="md:col-span-8" style={{ transform: 'translateZ(18px)' }}>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                {item.description || item.summary}
              </p>

              {Array.isArray(item.highlights) && item.highlights.length > 0 && (
                <ul className="mt-4 space-y-2 text-sm text-neutral-700 list-disc pl-5">
                  {item.highlights.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              )}

              {Array.isArray(item.tech) && item.tech.length > 0 && (
                <div className="mt-5 pt-4 border-t border-neutral-900/10 flex flex-wrap gap-2">
                  {item.tech.map((tag) => (
                    <TechPill
                      key={tag}
                      label={tag}
                      accentHex={state.accentHex}
                    />
                  ))}
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}