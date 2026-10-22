'use client';

import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, useAnimations } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';

// 1. Radial Shooting Star Trails — diagonal streaks emanating outward from center
// (Matching exact look in user screenshots: angled line streaks across dark space)
function RadialStarStreaks({ count = 260 }) {
  const streaksRef = useRef();

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 2 * 3);
    const col = new Float32Array(count * 2 * 3);

    const white = new THREE.Color('#ffffff');
    const lavender = new THREE.Color('#e2d9f3');
    const violet = new THREE.Color('#c084fc');

    for (let i = 0; i < count; i++) {
      // Random angle spreading across all 360 degrees around center
      const angle = Math.random() * Math.PI * 2;
      // Random inner start radius (near center area)
      const innerR = 0.5 + Math.random() * 3.5;
      // Random streak length
      const length = 0.8 + Math.random() * 4.5;
      // Slight z spread for depth
      const z = (Math.random() - 0.5) * 8;

      // Start point (inner)
      const x1 = Math.cos(angle) * innerR;
      const y1 = Math.sin(angle) * innerR * 0.75; // slight elliptical compression

      // End point (outer, shooting outward)
      const x2 = Math.cos(angle) * (innerR + length);
      const y2 = Math.sin(angle) * (innerR + length) * 0.75;

      pos[i * 6 + 0] = x1;
      pos[i * 6 + 1] = y1;
      pos[i * 6 + 2] = z;

      pos[i * 6 + 3] = x2;
      pos[i * 6 + 4] = y2;
      pos[i * 6 + 5] = z;

      const pick = Math.random();
      const base = pick > 0.5 ? white : pick > 0.25 ? lavender : violet;
      const bright = 0.3 + Math.random() * 0.6;

      // Head (inner): faint start
      col[i * 6 + 0] = base.r * bright * 0.08;
      col[i * 6 + 1] = base.g * bright * 0.08;
      col[i * 6 + 2] = base.b * bright * 0.08;

      // Tail (outer): bright streak tip
      col[i * 6 + 3] = base.r * bright;
      col[i * 6 + 4] = base.g * bright;
      col[i * 6 + 5] = base.b * bright;
    }

    return { positions: pos, colors: col };
  }, [count]);

  useFrame(({ clock }) => {
    if (!streaksRef.current) return;
    // Slow steady rotation — gives the illusion of spiral/orbiting motion
    streaksRef.current.rotation.z += 0.00035;
  });

  return (
    <lineSegments ref={streaksRef} position={[0, 0.5, -3]}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial
        vertexColors
        transparent
        opacity={0.75}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </lineSegments>
  );
}

// 2. Sparse deep-space background star dots (stationary + slow drift)
function DeepSpaceStars({ count = 400 }) {
  const pointsRef = useRef();

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = 2 * Math.PI * Math.random();
      const r = 8 + Math.random() * 20;
      pos[i3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, [count]);

  useFrame(() => {
    if (pointsRef.current) {
      pointsRef.current.rotation.z += 0.0003;
      pointsRef.current.rotation.x += 0.00008;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#ffffff"
        size={0.04}
        sizeAttenuation
        transparent
        opacity={0.7}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// 3. 3D GLB Black Hole Model — keep ORIGINAL materials (golden/amber accretion disk)
function GLTFBlackHole({ scrollProgress = 0, mouseX = 0 }) {
  const gltf = useGLTF('/blackhole_compress.glb');
  const groupRef = useRef();
  const { scene, animations } = gltf || {};
  const { actions } = useAnimations(animations || [], groupRef);

  // Play all embedded animations (accretion disk rotation etc.)
  useEffect(() => {
    if (actions && animations && animations.length > 0) {
      Object.values(actions).forEach((action) => {
        if (action) {
          action.setEffectiveTimeScale(1.0);
          action.reset().fadeIn(0.5).play();
        }
      });
    }
  }, [actions, animations]);

  // DO NOT tint/override materials — preserve the original GLB golden/amber colors
  useEffect(() => {
    if (!scene) return;
    scene.traverse((child) => {
      if (child.isMesh && child.material) {
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        mats.forEach((mat) => {
          // Ensure tone-mapping so original golds render vividly
          mat.toneMapped = true;
          mat.needsUpdate = true;
        });
      }
    });
  }, [scene]);

  useFrame(() => {
    if (!groupRef.current) return;

    // At scroll=0: sit at bottom horizon. As scroll increases, rise upward + scale up
    const baseY = -2.2;
    const targetY = baseY + scrollProgress * 3.2;
    const targetScale = 1.0 + scrollProgress * 1.0;

    groupRef.current.position.y += (targetY - groupRef.current.position.y) * 0.07;
    groupRef.current.position.x += (mouseX * 0.12 - groupRef.current.position.x) * 0.04;

    const cur = groupRef.current.scale.x;
    groupRef.current.scale.setScalar(cur + (targetScale - cur) * 0.07);
  });

  if (!scene) return null;

  return (
    // Tilted slightly forward so arch faces the camera like the reference
    <group ref={groupRef} position={[0, -2.2, 0]} rotation={[0.3, 0, 0]}>
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload('/blackhole_compress.glb');

// 4. Purple outer glow arch ring — separate from the GLB so it stays styled
function HorizonGlowArch({ scrollProgress = 0 }) {
  const archRef = useRef();

  useFrame(({ mouse }) => {
    if (!archRef.current) return;
    const baseY = -2.2;
    const targetY = baseY + scrollProgress * 3.2;
    const targetScale = 1.0 + scrollProgress * 1.0;

    archRef.current.position.y += (targetY - archRef.current.position.y) * 0.07;
    archRef.current.position.x += (mouse.x * 0.12 - archRef.current.position.x) * 0.04;
    const cur = archRef.current.scale.x;
    archRef.current.scale.setScalar(cur + (targetScale - cur) * 0.07);
  });

  return (
    <group ref={archRef} position={[0, -2.2, 0]} rotation={[0.3, 0, 0]}>
      {/* Bright inner white ring */}
      <mesh>
        <torusGeometry args={[1.72, 0.04, 32, 200, Math.PI]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#ffffff"
          emissiveIntensity={8}
          toneMapped={false}
        />
      </mesh>

      {/* Vibrant purple outer glow ring */}
      <mesh>
        <torusGeometry args={[1.80, 0.16, 32, 200, Math.PI]} />
        <meshStandardMaterial
          color="#9b59d4"
          emissive="#8b5cf6"
          emissiveIntensity={5}
          toneMapped={false}
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Wide atmospheric purple aura */}
      <mesh>
        <torusGeometry args={[1.92, 0.38, 32, 200, Math.PI]} />
        <meshStandardMaterial
          color="#7c3aed"
          emissive="#6d28d9"
          emissiveIntensity={2.5}
          toneMapped={false}
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Horizontal ground light beam along horizon line */}
      <mesh position={[0, 0.02, 0.06]}>
        <planeGeometry args={[16, 0.12]} />
        <meshBasicMaterial
          color="#a855f7"
          transparent
          opacity={0.6}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Black void fill (dark semi-circle blocking behind the arch) */}
      <mesh position={[0, 0, -0.04]}>
        <circleGeometry args={[1.68, 64, 0, Math.PI]} />
        <meshBasicMaterial color="#000000" />
      </mesh>
    </group>
  );
}

// Main exported scene
export function BlackHoleModel({ scrollProgress = 0 }) {
  return (
    <>
      {/* Scene lighting */}
      <ambientLight intensity={0.15} />
      <pointLight position={[0, -1, 3]} intensity={5} color="#a855f7" distance={12} />
      <pointLight position={[-3, 2, 2]} intensity={1.2} color="#c084fc" distance={10} />
      <pointLight position={[3, 2, 2]} intensity={0.8} color="#7c3aed" distance={10} />

      {/* 1. Deep space star dots */}
      <DeepSpaceStars count={350} />

      {/* 2. Radial shooting star streaks (matching screenshots) */}
      <RadialStarStreaks count={260} />

      {/* 3. Actual 3D GLB black hole (golden/amber authentic colors) */}
      <GLTFBlackHole scrollProgress={scrollProgress} />

      {/* 4. Purple glow arch on top */}
      <HorizonGlowArch scrollProgress={scrollProgress} />

      {/* 5. Bloom postprocessing for the glowing violet/white halo */}
      <EffectComposer multisampling={0} disableNormalPass>
        <Bloom
          intensity={1.6}
          luminanceThreshold={0.25}
          luminanceSmoothing={0.5}
          mipmapBlur
        />
      </EffectComposer>
    </>
  );
}
