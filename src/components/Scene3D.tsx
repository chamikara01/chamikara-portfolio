import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

/** Slowly rotating faceted core + wireframe shell that tilts toward the pointer. */
function Core({ paused }: { paused: boolean }) {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    if (!paused) {
      g.rotation.y += delta * 0.1;
      g.rotation.x += delta * 0.03;
    }
    // ease the whole group toward the pointer for a subtle parallax tilt
    g.position.x += (pointer.x * 0.4 - g.position.x) * 0.05;
    g.position.y += (pointer.y * 0.3 - g.position.y) * 0.05;
  });

  return (
    <group ref={group} scale={0.9}>
      {/* translucent glowing core - a faint gem, never an opaque blob */}
      <mesh>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshStandardMaterial
          color="#1E293B"
          emissive="#3B82F6"
          emissiveIntensity={0.5}
          roughness={0.3}
          metalness={0.5}
          transparent
          opacity={0.22}
          flatShading
        />
      </mesh>
      {/* wireframe shell */}
      <mesh scale={1.5}>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshBasicMaterial color="#2563EB" wireframe transparent opacity={0.3} />
      </mesh>
      {/* faint outer cage */}
      <mesh scale={2.15} rotation={[0.4, 0.2, 0]}>
        <icosahedronGeometry args={[1.15, 0]} />
        <meshBasicMaterial color="#1D4ED8" wireframe transparent opacity={0.09} />
      </mesh>
    </group>
  );
}

/** Ambient dust of points drifting through the scene. */
function Particles({ count = 700, paused }: { count?: number; paused: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 7;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (ref.current && !paused) ref.current.rotation.y += delta * 0.014;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#93C5FD"
        transparent
        opacity={0.65}
        sizeAttenuation
      />
    </points>
  );
}

export function Scene3D() {
  const reduce = useReducedMotion();
  return (
    <Canvas
      className="hero__canvas"
      dpr={[1, 1.8]}
      camera={{ position: [0, 0, 7.2], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      {/* No scene.background - the canvas stays transparent so the dark page shows through. */}
      <fog attach="fog" args={["#0B1120", 8, 18]} />
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={40} color="#2563EB" />
      <pointLight position={[-6, -3, 2]} intensity={22} color="#3B82F6" />
      <Core paused={!!reduce} />
      <Particles paused={!!reduce} />
    </Canvas>
  );
}
