/* eslint-disable react/no-unknown-property */
import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Icosahedron, Torus } from "@react-three/drei";
import * as THREE from "three";

const lerp = (a, b, t) => a + (b - a) * t;

/* ---------------- scroll progress (0 -> 1 across the hero viewport) ---------------- */
function useScrollProgress() {
  const progress = useRef(0);
  useEffect(() => {
    const update = () => {
      const h = window.innerHeight || 1;
      progress.current = Math.min(1, Math.max(0, window.scrollY / h));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return progress;
}

/* ---------------- global pointer (works even when text overlays the canvas) -------- */
function usePointer() {
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return pointer;
}

/* ---------------- core object ---------------- */
function DataNode({ scroll }) {
  const group = useRef();
  const mesh = useRef();
  const inner = useRef();
  const core = useRef();
  const outerMat = useRef();
  const innerMat = useRef();
  const coreMat = useRef();

  const colorA = useMemo(() => new THREE.Color("#00f0ff"), []);
  const colorB = useMemo(() => new THREE.Color("#7c5cff"), []);
  const tmp = useMemo(() => new THREE.Color(), []);

  useFrame((state, delta) => {
    const p = scroll.current;
    const t = state.clock.getElapsedTime();

    if (group.current) {
      // scroll pushes the whole node up, back and tilts it
      group.current.position.y = lerp(group.current.position.y, p * 2.6, 0.08);
      group.current.position.z = lerp(group.current.position.z, -p * 3.5, 0.08);
      group.current.rotation.z = lerp(group.current.rotation.z, p * 0.6, 0.08);
      const s = 1 - p * 0.35;
      group.current.scale.setScalar(lerp(group.current.scale.x, s, 0.08));
    }
    if (mesh.current) {
      mesh.current.rotation.y += delta * (0.15 + p * 2.2);
      mesh.current.rotation.x += delta * (0.05 + p * 0.9);
    }
    if (inner.current) {
      inner.current.rotation.y -= delta * (0.25 + p * 3);
      inner.current.scale.setScalar(0.55 + Math.sin(t * 1.2) * 0.03 + p * 0.5);
    }
    if (core.current) {
      core.current.scale.setScalar(0.16 + Math.sin(t * 2.4) * 0.02 + p * 0.35);
    }
    // colour shift cyan -> violet as you scroll
    tmp.copy(colorA).lerp(colorB, p);
    if (innerMat.current) {
      innerMat.current.color.copy(tmp);
      innerMat.current.opacity = 0.28 + p * 0.35;
    }
    if (coreMat.current) {
      coreMat.current.color.copy(tmp);
      coreMat.current.opacity = 0.6 + p * 0.4;
    }
    if (outerMat.current) {
      outerMat.current.opacity = 0.55 * (1 - p * 0.7);
    }
  });

  return (
    <group ref={group}>
      <Icosahedron ref={mesh} args={[1.9, 1]}>
        <meshBasicMaterial ref={outerMat} color="#1f2a2c" wireframe transparent opacity={0.55} />
      </Icosahedron>
      <Icosahedron ref={inner} args={[1.9, 2]}>
        <meshBasicMaterial ref={innerMat} color="#00f0ff" wireframe transparent opacity={0.28} />
      </Icosahedron>
      <Icosahedron ref={core} args={[1.9, 3]}>
        <meshBasicMaterial ref={coreMat} color="#00f0ff" transparent opacity={0.6} />
      </Icosahedron>
    </group>
  );
}

/* ---------------- orbit rings that unfold on scroll ---------------- */
function Rings({ scroll }) {
  const a = useRef();
  const b = useRef();
  const matA = useRef();
  const matB = useRef();

  useFrame((state, delta) => {
    const p = scroll.current;
    if (a.current) {
      a.current.rotation.z += delta * (0.1 + p * 1.2);
      a.current.rotation.x = lerp(1.4, 0.2, p);
    }
    if (b.current) {
      b.current.rotation.z -= delta * (0.14 + p * 1.6);
      b.current.rotation.y = lerp(1.2, 0.1, p);
    }
    if (matA.current) matA.current.opacity = 0.12 + p * 0.35;
    if (matB.current) matB.current.opacity = 0.1 + p * 0.3;
  });

  return (
    <group>
      <Torus ref={a} args={[3, 0.006, 8, 160]}>
        <meshBasicMaterial ref={matA} color="#00f0ff" transparent opacity={0.12} />
      </Torus>
      <Torus ref={b} args={[3.9, 0.005, 8, 160]}>
        <meshBasicMaterial ref={matB} color="#7c5cff" transparent opacity={0.1} />
      </Torus>
    </group>
  );
}

/* ---------------- particle cloud that disperses on scroll ---------------- */
function Cloud({ scroll }) {
  const ref = useRef();
  const mat = useRef();
  const positions = useMemo(() => {
    const count = 1800;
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
    const p = scroll.current;
    if (ref.current) {
      ref.current.rotation.y += delta * (0.03 + p * 0.6);
      ref.current.rotation.x -= delta * (0.01 + p * 0.2);
      const s = 1 + p * 1.1;
      ref.current.scale.setScalar(lerp(ref.current.scale.x, s, 0.08));
    }
    if (mat.current) {
      mat.current.size = 0.03 + p * 0.03;
      mat.current.opacity = 1 - p * 0.55;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        ref={mat}
        transparent
        color="#8fa3a6"
        size={0.03}
        sizeAttenuation
        depthWrite={false}
        opacity={1}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

/* ---------------- camera rig: mouse parallax + scroll dolly ---------------- */
function Rig({ scroll, pointer }) {
  useFrame((state) => {
    const p = scroll.current;
    const px = pointer.current.x * 0.5;
    const py = pointer.current.y * 0.5;
    state.camera.position.x += (px - state.camera.position.x) * 0.04;
    state.camera.position.y += (-py + p * 0.9 - state.camera.position.y) * 0.04;
    const targetZ = 7 - p * 2.6;
    state.camera.position.z += (targetZ - state.camera.position.z) * 0.05;
    state.camera.lookAt(0, p * 1.6, 0);
  });
  return null;
}

export default function HeroScene() {
  const scroll = useScrollProgress();
  const pointer = usePointer();

  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      data-testid="hero-3d-canvas"
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.5} />
        <DataNode scroll={scroll} />
        <Rings scroll={scroll} />
        <Cloud scroll={scroll} />
        <Rig scroll={scroll} pointer={pointer} />
      </Suspense>
    </Canvas>
  );
}
