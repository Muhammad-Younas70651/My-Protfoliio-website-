import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { OrbitRig } from './OrbitRig';
import { KineticSculpture } from './KineticSculpture';

export function SceneCanvas({ className = 'h-[380px]w-full' }) {
  return (
    <div className={className}>
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 5], fov: 42 }}>
        <ambientLight intensity={0.75} />
        <directionalLight position={[4, 6, 5]} intensity={1.6} />
        <Suspense fallback={null}>
          <Environment preset="studio" />
          <OrbitRig>
            <KineticSculpture />
          </OrbitRig>
        </Suspense>
      </Canvas>
    </div>
  );
}