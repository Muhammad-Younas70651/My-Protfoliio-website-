import { useState, useEffect } from 'react';

export function usePointerTilt(strength = 1) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointerMove = (e) => {
      const x = ((e.clientX / window.innerWidth) * 2 - 1) * strength;
      const y = (-(e.clientY / window.innerHeight) * 2 + 1) * strength;
      setPointer({ x, y });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [strength]);

  return pointer;
}