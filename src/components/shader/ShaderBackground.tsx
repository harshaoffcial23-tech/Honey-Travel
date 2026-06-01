import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  metallicVertexShader,
  metallicFragmentShader,
  particleVertexShader,
  particleFragmentShader,
} from './MetallicFlowShader';

interface ShaderBackgroundProps {
  velocityRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ normalizedX: number; normalizedY: number }>;
}

const MetallicPlane: React.FC<ShaderBackgroundProps> = ({ velocityRef }) => {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { viewport } = useThree();

  const uniforms = useMemo(
    () => ({
      u_time: { value: 0.0 },
      u_resolution: { value: new THREE.Vector2(viewport.width, viewport.height) },
      u_scrollSpeed: { value: 0.0 },
    }),
    []
  );

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.u_time.value = state.clock.getElapsedTime();
      materialRef.current.uniforms.u_scrollSpeed.value = velocityRef.current * 0.001;
    }
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={metallicVertexShader}
        fragmentShader={metallicFragmentShader}
        uniforms={uniforms}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
};

const ParticleDust: React.FC<ShaderBackgroundProps> = ({ mouseRef }) => {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const mouseSmooth = useRef(new THREE.Vector2(0, 0));

  const { positions, seeds } = useMemo(() => {
    const count = 200;
    const pos = new Float32Array(count * 3);
    const seedArr = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
      seedArr[i] = Math.random();
    }
    return { positions: pos, seeds: seedArr };
  }, []);

  const uniforms = useMemo(
    () => ({
      u_time: { value: 0.0 },
      u_mouse: { value: new THREE.Vector2(0, 0) },
    }),
    []
  );

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.u_time.value = state.clock.getElapsedTime();

      // Smooth mouse lerp
      mouseSmooth.current.x += (mouseRef.current.normalizedX - mouseSmooth.current.x) * 0.1;
      mouseSmooth.current.y += (mouseRef.current.normalizedY - mouseSmooth.current.y) * 0.1;
      materialRef.current.uniforms.u_mouse.value.set(mouseSmooth.current.x, mouseSmooth.current.y);
    }
  });

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-seed" args={[seeds, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        vertexShader={particleVertexShader}
        fragmentShader={particleFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

const Scene: React.FC<ShaderBackgroundProps> = (props) => {
  return (
    <>
      <MetallicPlane {...props} />
      <ParticleDust {...props} />
    </>
  );
};

const ShaderBackground: React.FC<ShaderBackgroundProps> = (props) => {
  return (
    <div
      className="fixed inset-0"
      style={{ zIndex: 0 }}
    >
      <Canvas
        orthographic
        camera={{ zoom: 1, position: [0, 0, 1], near: 0.1, far: 100 }}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
        style={{ width: '100%', height: '100%' }}
      >
        <Scene {...props} />
      </Canvas>
    </div>
  );
};

export default ShaderBackground;
