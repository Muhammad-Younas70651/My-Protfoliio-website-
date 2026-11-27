import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { SCULPTURE_MODES, ACCENT_SWATCHES } from '../../data/themeData';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const { state, dispatch } = usePortfolio();

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-900/15 bg-[#f5f3ee]/85 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="font-mono text-sm font-bold tracking-tight flex items-center gap-2"
        >
          <span
            style={{ backgroundColor: state.accentHex }}
            className="w-2.5 h-2.5 inline-block"
          />
          YOUNAS.DEV
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs uppercase tracking-wider text-neutral-700 hover:text-neutral-950 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          {/* Live 3D Material Switcher */}
          <div className="hidden sm:flex items-center border border-neutral-900/20 p-0.5 bg-white/60">
            {SCULPTURE_MODES.map((mode) => {
              const active = state.sculptureMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() =>
                    dispatch({ type: 'SET_SCULPTURE_MODE', payload: mode.id })
                  }
                  className={`font-mono text-[10px] uppercase px-2.5 py-1 transition-colors cursor-pointer ${
                    active
                      ? 'bg-neutral-950 text-white'
                      : 'text-neutral-600 hover:text-neutral-950'
                  }`}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>

          {/* Live Accent Color Swatches */}
          <div className="flex items-center gap-2">
            {ACCENT_SWATCHES.map((swatch) => (
              <button
                key={swatch.hex}
                type="button"
                aria-label={`Accent ${swatch.name}`}
                onClick={() =>
                  dispatch({ type: 'SET_ACCENT_HEX', payload: swatch.hex })
                }
                style={{ backgroundColor: swatch.hex }}
                className={`w-4 h-4 transition-transform cursor-pointer ${
                  state.accentHex === swatch.hex
                    ? 'scale-125 ring-2 ring-offset-2 ring-neutral-900'
                    : 'opacity-75 hover:opacity-100'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}