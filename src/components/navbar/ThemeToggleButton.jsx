import React from 'react';
import { motion } from 'motion/react';
import { useTheme } from '../../context/ThemeContext';

export function ThemeToggleButton({ className = '' }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      aria-pressed={isDark}
      whileHover={{ scale: 1.05, rotateY: isDark ? -12 : 12 }}
      whileTap={{ scale: 0.94 }}
      style={{
        borderColor: 'var(--border-strong)',
        background: 'var(--bg-elevated)',
        boxShadow: isDark
          ? '0 0 18px rgba(59, 130, 246, 0.35)'
          : '0 6px 18px rgba(11, 25, 44, 0.12)',
      }}
      className={`group relative flex items-center gap-2.5 rounded-full border px-3 py-1.5 text-xs font-semibold tracking-wide transition-colors cursor-pointer select-none ${className}`}
    >
      <span
        className="relative flex h-6 w-6 items-center justify-center rounded-full overflow-hidden"
        style={{
          background: isDark
            ? 'linear-gradient(135deg, #3b82f6, #22d3ee)'
            : 'linear-gradient(135deg, #1d4ed8, #0284c7)',
        }}
      >
        <motion.span
          key={isDark ? 'moon' : 'sun'}
          initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          exit={{ rotate: 90, scale: 0.4, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 20 }}
          className="text-white leading-none text-sm"
        >
          {isDark ? '☾' : '☀'}
        </motion.span>
      </span>

      <span style={{ color: 'var(--text-primary)' }}>
        {isDark ? 'Dark' : 'Light'}
      </span>
    </motion.button>
  );
}