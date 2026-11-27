import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePointerTilt } from '../../hooks/usePointerTilt';

export function OrbitRig({ children }) {
  const rigRef = useRef(null);
  const pointer = usePointerTilt(0.45);

  useFrame(() => {
    if (!rigRef.current) return;
    rigRef.current.rotation.y = THREE.MathUtils.lerp(
      rigRef.current.rotation.y,
      pointer.x * 0.65,
      0.06
    );
    rigRef.current.rotation.x = THREE.MathUtils.lerp(
      rigRef.current.rotation.x,
      -pointer.y * 0.45,
      0.06
    );
  });

  return <group ref={rigRef}>{children}</group>;
}