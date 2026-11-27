import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial } from '@react-three/drei';
import { usePortfolio } from '../../context/PortfolioContext';

export function KineticSculpture() {
  const coreRef = useRef(null);
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);
  const { state } = usePortfolio();

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.5;
      coreRef.current.rotation.z += dt * 0.2;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z -= dt * 0.35;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.x += dt * 0.45;
    }
  });

  return (
    <group>
      <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.7}>
        <mesh ref={coreRef} scale={1.35}>
          <octahedronGeometry args={[1, 0]} />
          {state.sculptureMode === 'wireframe' && (
            <meshBasicMaterial color={state.accentHex} wireframe />
          )}
          {state.sculptureMode === 'glass' && (
            <MeshTransmissionMaterial
              color={state.accentHex}
              thickness={0.65}
              roughness={0.12}
              ior={1.45}
            />
          )}
          {state.sculptureMode === 'monolith' && (
            <meshStandardMaterial
              color={state.accentHex}
              roughness={0.3}
              metalness={0.25}
            />
          )}
        </mesh>
      </Float>

      <mesh ref={outerRingRef} rotation={[Math.PI / 3, 0, 0]} scale={2.05}>
        <torusGeometry args={[1, 0.012, 16, 100]} />
        <meshBasicMaterial color="#171717" />
      </mesh>

      <mesh ref={innerRingRef} rotation={[0, Math.PI / 4, 0]} scale={1.75}>
        <torusGeometry args={[1, 0.01, 16, 100]} />
        <meshBasicMaterial color={state.accentHex} />
      </mesh>
    </group>
  );
}