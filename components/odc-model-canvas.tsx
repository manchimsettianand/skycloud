
'use client';

import { Canvas } from '@react-three/fiber';
import {
  OrbitControls,
  useGLTF,
  ContactShadows,
} from '@react-three/drei';
import { Suspense, useMemo } from 'react';

function Model() {
  const { scene } = useGLTF('/models/odc1.glb');

  const model = useMemo(() => scene.clone(true), [scene]);

  return (
    <primitive
      object={model}
      scale={1}
      position={[0, 0, 0]}
    />
  );
}

function Loading() {
  return (
    <mesh>
      <icosahedronGeometry args={[0.65, 1]} />
      <meshStandardMaterial
        color="#8a68ff"
        wireframe
      />
    </mesh>
  );
}

export default function ODCModelCanvas() {
  return (
    <Canvas
      camera={{
        position: [7, 4, 8],
        fov: 38,
        near: 0.1,
        far: 100,
      }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
    >
      <color attach="background" args={['#080b18']} />

      <ambientLight intensity={0.65} />

      <hemisphereLight
        args={['#b9caff', '#11152a', 1.1]}
      />

      <directionalLight
        position={[6, 8, 5]}
        intensity={2}
      />

      <directionalLight
        position={[-5, 2, -4]}
        intensity={0.8}
        color="#8a68ff"
      />

      <pointLight
        position={[0, -3, 4]}
        intensity={1.2}
        color="#7660ff"
      />

      <Suspense fallback={<Loading />}>
        <Model />
      </Suspense>

      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={4}
        maxDistance={12}
        autoRotate
        autoRotateSpeed={0.3}
        enableDamping
        dampingFactor={0.06}
      />
    </Canvas>
  );
}

useGLTF.preload('/models/odc1.glb');
