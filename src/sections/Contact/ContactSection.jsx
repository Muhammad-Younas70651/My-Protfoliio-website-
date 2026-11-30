import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useContactForm } from '../../hooks/useContactForm';
import { sendContactMessage } from '../../services/contactService';
import { usePortfolio } from '../../context/PortfolioContext';
import { RevealLine } from '../../components/animations/RevealLine';
import { ActionButton } from '../../components/common/ActionButton';

export function ContactSection() {
  const { state } = usePortfolio();
  const {
    values,
    status,
    errorMessage,
    handleChange,
    handleSubmit,
    resetForm,
  } = useContactForm(sendContactMessage);

  const panelRef = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawY, { stiffness: 190, damping: 24, mass: 0.7 });
  const rotateY = useSpring(rawX, { stiffness: 190, damping: 24, mass: 0.7 });

  const handlePointerMove = (e) => {
    const el = panelRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(px * 6);
    rawY.set(-py * 6);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section
      id="contact"
      className="border-t border-neutral-900/20 py-24 px-6 max-w-6xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-2">
            05 / Initiate Contact
          </p>
          <RevealLine>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tighter">
              LET&apos;S BUILD TOGETHER.
            </h2>
          </RevealLine>

          <p className="mt-5 text-neutral-700 leading-relaxed">
            Have a frontend project, React application, or interactive web concept in mind? Send a message directly and I&apos;ll get back to you promptly.
          </p>

          <div className="mt-8 border-t border-neutral-900/15 pt-6 space-y-2 font-mono text-xs text-neutral-600">
            <p>
              STATUS:{' '}
              <span style={{ color: state.accentHex }} className="font-bold">
                OPEN FOR OPPORTUNITIES
              </span>
            </p>
            <p>EMAIL: myounas8776@gmail.com</p>
            <p>GITHUB: github.com/Muhammad-Younas70651</p>
          </div>
        </div>

        <div className="lg:col-span-7" style={{ perspective: '1200px' }}>
          <motion.div
            ref={panelRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            initial={{ opacity: 0, y: 22, rotateX: 6 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5 }}
            style={{
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
              boxShadow: `0 20px 38px -24px ${state.accentHex}55`,
            }}
            className="border border-neutral-900/25 bg-white/85 backdrop-blur-xs p-6 sm:p-8"
          >
            <div style={{ transform: 'translateZ(18px)' }}>
              {status === 'success' ? (
                <div className="py-8 space-y-4">
                  <p
                    style={{ color: state.accentHex }}
                    className="font-mono text-xs uppercase tracking-widest font-bold"
                  >
                    ● Transmission Confirmed
                  </p>
                  <h3 className="text-2xl font-bold text-neutral-950">
                    Message received. Thank you!
                  </h3>
                  <p className="text-sm text-neutral-700">
                    Your inquiry has been logged. I will review your details and reply shortly.
                  </p>
                  <div className="pt-2">
                    <ActionButton
                      label="Send Another Message"
                      variant="ghost"
                      onClick={resetForm}
                    />
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block font-mono text-xs uppercase tracking-wider text-neutral-700 mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={values.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full border border-neutral-900/25 bg-[#f5f3ee]/60 px-4 py-3 text-sm text-neutral-950 focus:outline-none focus:border-neutral-950"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block font-mono text-xs uppercase tracking-wider text-neutral-700 mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={values.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full border border-neutral-900/25 bg-[#f5f3ee]/60 px-4 py-3 text-sm text-neutral-950 focus:outline-none focus:border-neutral-950"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block font-mono text-xs uppercase tracking-wider text-neutral-700 mb-2"
                    >
                      Project Details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={values.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project, timeline, or role..."
                      className="w-full border border-neutral-900/25 bg-[#f5f3ee]/60 px-4 py-3 text-sm text-neutral-950 focus:outline-none focus:border-neutral-950"
                    />
                  </div>

                  {status === 'error' && (
                    <p className="font-mono text-xs text-red-600">
                      {errorMessage || 'Something went wrong. Please try again.'}
                    </p>
                  )}

                  <ActionButton
                    type="submit"
                    variant="primary"
                    label={
                      status === 'submitting' ? 'Sending...' : 'Send Message'
                    }
                  />
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}