import React from 'react';
import { motion } from 'framer-motion';
import { RESUME_DATA } from '../../data/resumeData';
import { Card3DTilt } from '../../components/motion/Motion3DPrimitives';

export function ResumeSection() {
  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <section
      id="resume"
      className="py-24 px-6 max-w-6xl mx-auto"
      style={{ borderTop: '1px solid var(--border-subtle)' }}
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <p
            style={{ color: 'var(--text-muted)' }}
            className="font-mono text-xs uppercase tracking-widest mb-2"
          >
            06 / Curriculum Vitae
          </p>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tighter">
            RESUME &amp; CREDENTIALS.
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <motion.a
            href={RESUME_DATA.fileUrl}
            download={RESUME_DATA.fileName}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            style={{
              backgroundColor: 'var(--accent-primary)',
              color: '#ffffff',
              boxShadow: '0 10px 24px -8px var(--accent-glow)',
            }}
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-opacity hover:opacity-95"
          >
            <span>↓ Download Resume</span>
          </motion.a>

          <motion.button
            type="button"
            onClick={handlePrint}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            style={{
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-primary)',
              borderColor: 'var(--border-strong)',
            }}
            className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            <span>⎙ Print / PDF</span>
          </motion.button>
        </div>
      </div>

      <Card3DTilt maxTilt={4} className="p-6 sm:p-10">
        <div style={{ transform: 'translateZ(16px)' }} className="space-y-10">
          {/* Header Block */}
          <div
            style={{ borderColor: 'var(--border-subtle)' }}
            className="pb-6 border-b flex flex-col lg:flex-row lg:items-center justify-between gap-4"
          >
            <div>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
                {RESUME_DATA.name}
              </h3>
              <p
                style={{ color: 'var(--accent-primary)' }}
                className="font-mono text-xs sm:text-sm font-semibold mt-1"
              >
                {RESUME_DATA.title}
              </p>
            </div>

            <div
              style={{ color: 'var(--text-secondary)' }}
              className="font-mono text-xs space-y-1 lg:text-right"
            >
              <p>{RESUME_DATA.location} · {RESUME_DATA.phone}</p>
              <p>{RESUME_DATA.email}</p>
              <p>{RESUME_DATA.linkedin} · {RESUME_DATA.portfolio}</p>
            </div>
          </div>

          {/* Summary */}
          <div>
            <h4
              style={{ color: 'var(--accent-primary)' }}
              className="font-mono text-xs uppercase tracking-widest font-bold mb-2"
            >
              Professional Summary
            </h4>
            <p
              style={{ color: 'var(--text-secondary)' }}
              className="text-sm sm:text-base leading-relaxed"
            >
              {RESUME_DATA.summary}
            </p>
          </div>

          {/* Experience */}
          <div>
            <h4
              style={{ color: 'var(--accent-primary)' }}
              className="font-mono text-xs uppercase tracking-widest font-bold mb-4"
            >
              Professional Experience
            </h4>
            <div className="space-y-6">
              {RESUME_DATA.experience.map((job) => (
                <div
                  key={`${job.company}-${job.period}`}
                  style={{ borderColor: 'var(--border-subtle)' }}
                  className="border-l-2 pl-4 sm:pl-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div>
                      <h5 className="text-base sm:text-lg font-bold">
                        {job.role} —{' '}
                        <span style={{ color: 'var(--accent-secondary)' }}>
                          {job.company}
                        </span>
                      </h5>
                      <p
                        style={{ color: 'var(--text-muted)' }}
                        className="font-mono text-xs"
                      >
                        {job.location}
                      </p>
                    </div>
                    <span
                      style={{ color: 'var(--text-muted)' }}
                      className="font-mono text-xs font-semibold"
                    >
                      {job.period}
                    </span>
                  </div>

                  <ul
                    style={{ color: 'var(--text-secondary)' }}
                    className="mt-3 space-y-1.5 text-sm list-disc pl-5"
                  >
                    {job.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills & Key Projects Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h4
                style={{ color: 'var(--accent-primary)' }}
                className="font-mono text-xs uppercase tracking-widest font-bold mb-4"
              >
                Technical Skills
              </h4>
              <div className="space-y-4">
                {Object.entries(RESUME_DATA.skills).map(([group, items]) => (
                  <div key={group}>
                    <p className="text-xs font-bold uppercase tracking-wider mb-2">
                      {group}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {items.map((skill) => (
                        <span
                          key={skill}
                          style={{
                            backgroundColor: 'var(--bg-input)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-primary)',
                          }}
                          className="border rounded-md px-2.5 py-1 font-mono text-xs"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4
                  style={{ color: 'var(--accent-primary)' }}
                  className="font-mono text-xs uppercase tracking-widest font-bold mb-3"
                >
                  Key Projects
                </h4>
                <div className="space-y-3">
                  {RESUME_DATA.keyProjects.map((proj) => (
                    <div
                      key={proj.name}
                      style={{
                        backgroundColor: 'var(--bg-input)',
                        borderColor: 'var(--border-subtle)',
                      }}
                      className="border rounded-xl p-3.5"
                    >
                      <p className="text-sm font-bold">{proj.name}</p>
                      <p
                        style={{ color: 'var(--text-secondary)' }}
                        className="text-xs mt-1 leading-relaxed"
                      >
                        {proj.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4
                  style={{ color: 'var(--accent-primary)' }}
                  className="font-mono text-xs uppercase tracking-widest font-bold mb-2"
                >
                  Education &amp; Highlights
                </h4>
                <p className="text-sm font-bold">
                  {RESUME_DATA.education.degree}
                </p>
                <p
                  style={{ color: 'var(--text-secondary)' }}
                  className="text-xs mt-0.5"
                >
                  {RESUME_DATA.education.institution} ({RESUME_DATA.education.period})
                </p>
                <p
                  style={{ color: 'var(--text-muted)' }}
                  className="font-mono text-xs mt-1.5"
                >
                  Coursework: {RESUME_DATA.education.coursework}
                </p>

                <ul
                  style={{ color: 'var(--text-secondary)' }}
                  className="mt-3 space-y-1.5 text-xs list-disc pl-5"
                >
                  {RESUME_DATA.achievements.map((ach, idx) => (
                    <li key={idx}>{ach}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Card3DTilt>
    </section>
  );
}