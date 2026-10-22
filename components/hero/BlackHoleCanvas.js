'use client';

import React, { useRef, useEffect, Suspense, memo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, useAnimations } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';

// 3D Model Component decoupled from React re-renders
function PurpleGLTFModel({ mouseXRef, scrollRef }) {
  const groupRef = useRef();
  const gltf = useGLTF('/blackhole_purple.glb');
  const { scene, animations } = gltf || {};
  const { actions } = useAnimations(animations || [], groupRef);

  // Play embedded 3D swirling animation once on mount
  useEffect(() => {
    if (actions && animations && animations.length > 0) {
      Object.values(actions).forEach((action) => {
        if (action) {
          action.setEffectiveTimeScale(0.85);
          action.reset().fadeIn(0.4).play();
        }
      });
    }
  }, [actions, animations]);

  // Configure materials for incandescent purple & white core once on load
  useEffect(() => {
    if (!scene) return;
    scene.traverse((child) => {
      if (child.isMesh && child.material) {
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        mats.forEach((mat) => {
          mat.toneMapped = true;

          // Pure black event horizon core
          if (mat.name === 'Blackhole_core' || mat.name.toLowerCase().includes('core')) {
            mat.color = new THREE.Color('#000000');
            mat.roughness = 1.0;
            mat.metalness = 0.0;
            if (mat.emissive) mat.emissive = new THREE.Color('#000000');
          } else {
            // Relativistic accretion disk & photon sphere: boost emissive glow
            mat.emissive = new THREE.Color('#c084fc');
            mat.emissiveIntensity = 3.0;
            mat.transparent = true;
            mat.depthWrite = false;
          }
          mat.needsUpdate = true;
        });
      }
    });
  }, [scene]);

  useFrame(() => {
    if (!groupRef.current) return;
    const mx = mouseXRef?.current || 0;
    const sp = scrollRef?.current || 0;

    // Interactive mouse tilt parallax
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      mx * 0.15,
      0.06
    );

    // Phase 2 Transformation: dramatic horizontal expansion & flattening dome
    // Maps scrollProgress from 0.04 to 0.58
    const t = Math.min(Math.max((sp - 0.04) / 0.54, 0), 1);
    const easeT = t * t * (3 - 2 * t);

    // Dramatic horizontal expansion (scaleX: 1.35 -> 5.85) flattening the dome across the screen
    groupRef.current.scale.x = THREE.MathUtils.lerp(1.35, 5.85, easeT);
    groupRef.current.scale.y = THREE.MathUtils.lerp(1.35, 0.72, easeT);
    groupRef.current.scale.z = THREE.MathUtils.lerp(1.35, 2.4, easeT);

    // Focal center shifts upward from bottom horizon (-1.58 -> -0.68)
    groupRef.current.position.y = THREE.MathUtils.lerp(-1.58, -0.68, easeT);

    // Tilts slightly flatter into horizontal planar horizon
    groupRef.current.rotation.x = THREE.MathUtils.lerp(0.3, 0.12, easeT);
  });

  if (!scene) return null;

  return (
    // Positioned slightly to the left (-0.22) to align dead-center over the aperture button,
    // and elevated to -1.58 so the glowing accretion arch rises majestically above the horizon
    <group
      ref={groupRef}
      position={[-0.22, -1.58, 0]}
      rotation={[0.3, 0, 0]}
      scale={[1.35, 1.35, 1.35]}
    >
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload('/blackhole_purple.glb');

// Memoized Canvas: never unmounts, never tears down WebGL context on scroll
const BlackHoleCanvas = memo(function BlackHoleCanvas({ mouseX = 0, scrollProgress = 0 }) {
  const mouseXRef = useRef(mouseX);
  const scrollRef = useRef(scrollProgress);

  useEffect(() => {
    mouseXRef.current = mouseX;
  }, [mouseX]);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  return (
    <div className="w-full h-full pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 4.8], fov: 44 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          stencil: false,
          depth: true,
        }}
        dpr={[1, 1.75]}
        className="w-full h-full"
      >
        <ambientLight intensity={0.2} />
        <pointLight position={[0, -1, 3]} intensity={4.5} color="#c084fc" distance={10} />
        <pointLight position={[-3, 1, 2]} intensity={2.0} color="#7c3aed" distance={8} />
        <pointLight position={[3, 1, 2]} intensity={2.0} color="#9333ea" distance={8} />

        <Suspense fallback={null}>
          <PurpleGLTFModel mouseXRef={mouseXRef} scrollRef={scrollRef} />
        </Suspense>

        <EffectComposer multisampling={0} disableNormalPass>
          <Bloom
            intensity={1.8}
            luminanceThreshold={0.35}
            luminanceSmoothing={0.55}
            mipmapBlur
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
});

export default BlackHoleCanvas;
