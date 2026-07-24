/* eslint-disable react/no-unknown-property */
import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Icosahedron } from "@react-three/drei";
import * as THREE from "three";

function DataNode() {
  const mesh = useRef();
  const inner = useRef();

  useFrame((state, delta) => {
    if (mesh.current) {
      mesh.current.rotation.y += delta * 0.15;
      mesh.current.rotation.x += delta * 0.05;
    }
    if (inner.current) {
      inner.current.rotation.y -= delta * 0.25;
      const t = state.clock.getElapsedTime();
      inner.current.scale.setScalar(0.55 + Math.sin(t * 1.2) * 0.03);
    }
  });

  return (
    <group>
      <Icosahedron ref={mesh} args={[1.9, 1]}>
        <meshBasicMaterial color="#1f2a2c" wireframe transparent opacity={0.55} />
      </Icosahedron>
      <Icosahedron ref={inner} args={[1.9, 2]}>
        <meshBasicMaterial color="#00f0ff" wireframe transparent opacity={0.28} />
      </Icosahedron>
    </group>
  );
}

function Cloud() {
  const ref = useRef();
  const positions = useMemo(() => {
    const count = 1400;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3.5 + Math.random() * 3.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.03;
      ref.current.rotation.x -= delta * 0.01;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#5f6f72"
        size={0.03}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

function Rig() {
  useFrame((state) => {
    const x = state.pointer.x * 0.4;
    const y = state.pointer.y * 0.4;
    state.camera.position.x += (x - state.camera.position.x) * 0.03;
    state.camera.position.y += (-y - state.camera.position.y) * 0.03;
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      data-testid="hero-3d-canvas"
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.5} />
        <DataNode />
        <Cloud />
        <Rig />
      </Suspense>
    </Canvas>
  );
}
