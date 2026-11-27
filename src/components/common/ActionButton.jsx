import React from 'react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';

export function ActionButton({
  label,
  variant = 'primary',
  onClick,
  type = 'button',
  href,
  className = '',
}) {
  const { state } = usePortfolio();

  const baseClasses =
    'inline-flex items-center justify-center font-mono text-xs uppercase tracking-wider px-5 py-3 border transition-colors cursor-pointer select-none';

  let variantStyle = {};
  let variantClasses = '';

  if (variant === 'primary') {
    variantStyle = {
      backgroundColor: state.accentHex,
      borderColor: state.accentHex,
      color: '#ffffff',
    };
    variantClasses = 'hover:opacity-90';
  } else if (variant === 'secondary') {
    variantClasses =
      'bg-neutral-950 text-white border-neutral-950 hover:bg-neutral-800';
  } else {
    variantClasses =
      'bg-transparent text-neutral-950 border-neutral-950/30 hover:border-neutral-950';
  }

  const motionProps = {
    whileHover: { y: -2 },
    whileTap: { scale: 0.98 },
    transition: { type: 'spring', stiffness: 450, damping: 28 },
  };

  if (href) {
    return (
      <motion.a
        {...motionProps}
        href={href}
        target="_blank"
        rel="noreferrer"
        style={variantStyle}
        className={`${baseClasses} ${variantClasses} ${className}`}
      >
        {label}
      </motion.a>
    );
  }

  return (
    <motion.button
      {...motionProps}
      type={type}
      onClick={onClick}
      style={variantStyle}
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      {label}
    </motion.button>
  );
}