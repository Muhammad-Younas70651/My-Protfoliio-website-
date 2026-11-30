import React, { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { useLenisScroll } from './hooks/useLenisScroll';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ThemeToggleButton } from './components/navbar/ThemeToggleButton';
import {
  Ambient3DCanvas,
  Section3DTransition,
} from './components/motion/Motion3DPrimitives';
import { HeroSection } from './sections/Hero/HeroSection';
import { AboutSection } from './sections/About/AboutSection';
import { ExpertiseSection } from './sections/Expertise/ExpertiseSection';
import { ProjectsSection } from './sections/Projects/ProjectsSection';
import { ExperienceSection } from './sections/Experience/ExperienceSection';
import { ResumeSection } from './sections/Resume/ResumeSection';
import { ContactSection } from './sections/Contact/ContactSection';
import { TechPill } from './components/common/TechPill';
import { ActionButton } from './components/common/ActionButton';

function ProjectDetailModal() {
  const { state, dispatch } = usePortfolio();
  const project = state.activeProject;

  useEffect(() => {
    if (!project) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        dispatch({ type: 'CLOSE_PROJECT' });
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, dispatch]);

  if (!project) return null;

  const projectTech = project.tech || project.stack || [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={() => dispatch({ type: 'CLOSE_PROJECT' })}
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'var(--bg-card-hover)',
          color: 'var(--text-primary)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--shadow-3d-hover)',
        }}
        className="w-full max-w-xl border rounded-2xl p-6 sm:p-8 backdrop-blur-md"
      >
        <div
          style={{ color: 'var(--text-muted)' }}
          className="flex items-center justify-between font-mono text-xs uppercase tracking-wider mb-3"
        >
          <span style={{ color: 'var(--accent-primary)' }} className="font-bold">
            {project.category || project.discipline || 'PROJECT BRIEF'}
          </span>
          <button
            type="button"
            onClick={() => dispatch({ type: 'CLOSE_PROJECT' })}
            style={{ color: 'var(--text-primary)' }}
            className="font-bold cursor-pointer hover:opacity-80"
          >
            [CLOSE ×]
          </button>
        </div>

        <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
          {project.title}
        </h3>

        <p
          style={{ color: 'var(--text-secondary)' }}
          className="mt-4 text-sm sm:text-base leading-relaxed"
        >
          {project.description || project.summary}
        </p>

        {Array.isArray(project.highlights) && project.highlights.length > 0 && (
          <ul
            style={{ color: 'var(--text-secondary)' }}
            className="mt-4 space-y-1.5 text-sm list-disc pl-5"
          >
            {project.highlights.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        )}

        {Array.isArray(projectTech) && projectTech.length > 0 && (
          <div
            style={{ borderColor: 'var(--border-subtle)' }}
            className="mt-6 pt-4 border-t flex flex-wrap gap-2"
          >
            {projectTech.map((tag) => (
              <TechPill key={tag} label={tag} accentHex={state.accentHex} />
            ))}
          </div>
        )}

        <div
          style={{ borderColor: 'var(--border-subtle)' }}
          className="mt-7 pt-4 border-t flex flex-wrap items-center justify-end gap-3"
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
            label="Done"
            variant="primary"
            onClick={() => dispatch({ type: 'CLOSE_PROJECT' })}
          />
        </div>
      </div>
    </div>
  );
}

function PortfolioShell() {
  const { theme } = useTheme();
  useLenisScroll();

  return (
    <div
      id="top"
      data-theme={theme}
      style={{
        backgroundColor: 'var(--bg-canvas)',
        color: 'var(--text-primary)',
        transition: 'var(--transition-theme)',
      }}
      className="relative min-h-screen flex flex-col"
    >
      <Ambient3DCanvas />

      <div className="relative z-10 flex-1 flex flex-col">
        <header
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border-subtle)',
            backdropFilter: 'var(--glass-blur)',
          }}
          className="sticky top-0 z-40 border-b"
        >
          <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between gap-4">
            <div className="flex-1 min-w-0">
              <Navbar />
            </div>
            <ThemeToggleButton className="shrink-0" />
          </div>
        </header>

        <main className="flex-1">
          <Section3DTransition id="hero-shell">
            <HeroSection />
          </Section3DTransition>

          <Section3DTransition id="about-shell">
            <AboutSection />
          </Section3DTransition>

          <Section3DTransition id="expertise-shell">
            <ExpertiseSection />
          </Section3DTransition>

          <Section3DTransition id="projects-shell">
            <ProjectsSection />
          </Section3DTransition>

          <Section3DTransition id="experience-shell">
            <ExperienceSection />
          </Section3DTransition>

          <Section3DTransition id="resume-shell">
            <ResumeSection />
          </Section3DTransition>

          <Section3DTransition id="contact-shell">
            <ContactSection />
          </Section3DTransition>
        </main>

        <Footer />
        <ProjectDetailModal />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <PortfolioProvider>
          <PortfolioShell />
        </PortfolioProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}e