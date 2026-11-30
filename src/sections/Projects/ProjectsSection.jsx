import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { PROJECTS_DATA } from '../../data/projectsData';
import { useProjectFilter } from '../../hooks/useProjectFilter';
import { usePortfolio } from '../../context/PortfolioContext';
import { RevealLine } from '../../components/animations/RevealLine';
import { TechPill } from '../../components/common/TechPill';
import { ActionButton } from '../../components/common/ActionButton';

function Tilt3DProjectCard({ project, index, accentHex, onInspect }) {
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
    rawX.set(px * 12);
    rawY.set(-py * 12);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const projectCategory = project.category || project.discipline;
  const projectTech = project.tech || project.stack || [];

  return (
    <div style={{ perspective: '1100px' }} className="h-full">
      <motion.article
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        initial={{ opacity: 0, y: 24, rotateX: 8 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.35) }}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
          boxShadow: `0 18px 36px -22px ${accentHex}55`,
        }}
        whileHover={{ y: -6 }}
        className="h-full border border-neutral-900/25 bg-white/85 backdrop-blur-xs p-6 flex flex-col justify-between transition-colors hover:border-neutral-950"
      >
        <div style={{ transform: 'translateZ(20px)' }}>
          <div className="flex items-center justify-between font-mono text-xs text-neutral-500 mb-3">
            <span>{String(index + 1).padStart(2, '0')} / PROJECT</span>
            {projectCategory && (
              <span style={{ color: accentHex }} className="font-bold">
                {projectCategory}
              </span>
            )}
          </div>

          <h3 className="text-2xl font-bold tracking-tight text-neutral-950">
            {project.title}
          </h3>

          <p className="mt-3 text-sm text-neutral-700 leading-relaxed">
            {project.description || project.summary}
          </p>

          {Array.isArray(projectTech) && projectTech.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {projectTech.map((item) => (
                <TechPill key={item} label={item} accentHex={accentHex} />
              ))}
            </div>
          )}
        </div>

        <div
          style={{ transform: 'translateZ(28px)' }}
          className="mt-7 pt-4 border-t border-neutral-900/10 flex flex-wrap items-center gap-3"
        >
          {project.repoUrl && (
            <ActionButton
              label="Source Code"
              variant="ghost"
              href={project.repoUrl}
            />
          )}
          {project.liveUrl && (
            <ActionButton
              label="Live Demo"
              variant="secondary"
              href={project.liveUrl}
            />
          )}
          <ActionButton
            label="Inspect"
            variant="primary"
            onClick={() => onInspect(project)}
          />
        </div>
      </motion.article>
    </div>
  );
}

export function ProjectsSection() {
  const { state, dispatch } = usePortfolio();
  const safeProjects = Array.isArray(PROJECTS_DATA) ? PROJECTS_DATA : [];
  const filterResult = useProjectFilter(safeProjects) || {};

  const categories =
    filterResult.categories || filterResult.disciplines || ['All'];
  const activeCategory =
    filterResult.activeCategory ?? filterResult.activeDiscipline ?? 'All';
  const setActiveCategory =
    filterResult.setActiveCategory ||
    filterResult.setActiveDiscipline ||
    (() => {});
  const filteredProjects = Array.isArray(filterResult.filteredProjects)
    ? filterResult.filteredProjects
    : safeProjects;

  return (
    <section
      id="projects"
      className="border-t border-neutral-900/20 py-24 px-6 max-w-6xl mx-auto"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-2">
            03 / Selected Work ({filteredProjects.length})
          </p>
          <RevealLine>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tighter">
              FEATURED PROJECTS.
            </h2>
          </RevealLine>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <motion.button
                key={category}
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveCategory(category)}
                style={
                  isActive
                    ? {
                        backgroundColor: state.accentHex,
                        borderColor: state.accentHex,
                        color: '#ffffff',
                      }
                    : undefined
                }
                className={`font-mono text-xs uppercase tracking-wider px-3.5 py-2 border transition-colors cursor-pointer ${
                  isActive
                    ? 'font-bold'
                    : 'bg-white/70 text-neutral-700 border-neutral-900/20 hover:border-neutral-950'
                }`}
              >
                {category}
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project, idx) => (
          <Tilt3DProjectCard
            key={project.id || project.title || idx}
            project={project}
            index={idx}
            accentHex={state.accentHex}
            onInspect={(item) =>
              dispatch({ type: 'OPEN_PROJECT', payload: item })
            }
          />
        ))}
      </div>
    </section>
  );
}