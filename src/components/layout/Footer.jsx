import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';

export function Footer() {
  const { state } = usePortfolio();

  return (
    <footer className="border-t border-neutral-900/20 bg-white/50 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 font-mono text-xs text-neutral-600">
          <span
            style={{ backgroundColor: state.accentHex }}
            className="w-2 h-2 rounded-full animate-pulse"
          />
          <span>MUHAMMAD YOUNAS — REACT &amp; FRONTEND ENGINEER</span>
        </div>

        <div className="flex items-center gap-6 font-mono text-xs uppercase tracking-wider">
          <a
            href="https://github.com/Muhammad-Younas70651"
            target="_blank"
            rel="noreferrer"
            className="text-neutral-700 hover:text-neutral-950"
          >
            GitHub
          </a>
          <a
            href="#top"
            className="text-neutral-700 hover:text-neutral-950"
          >
            Back to Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}