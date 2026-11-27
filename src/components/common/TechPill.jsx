import React from 'react';

export function TechPill({ label, accentHex }) {
  return (
    <span
      style={{
        borderColor: accentHex || '#171717',
        color: accentHex || '#171717',
      }}
      className="inline-block font-mono text-[11px] uppercase tracking-wide px-2.5 py-1 border bg-white/75"
    >
      {label}
    </span>
  );
}