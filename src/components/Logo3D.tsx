import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

/** Rounded-rectangle shape, extruded into the shield body. */
function roundedRectShape(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/**
 * The Testing 101 mark as a true 3D beveled object: an extruded rounded-square
 * shield in metallic blue with a raised white checkmark (two beveled bars).
 * Built from light primitives so it renders everywhere (no textures / heavy meshes).
 */
function LogoMark({ paused }: { paused: boolean }) {
  const root = useRef<THREE.Group>(null);
  const shieldMat = useRef<THREE.MeshStandardMaterial>(null);
  const sweep = useRef<THREE.PointLight>(null);
  const { pointer, clock } = useThree();
  const [hovered, setHovered] = useState(false);
  const entered = useRef(0);

  const shieldGeo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(roundedRectShape(2.5, 2.5, 0.62), {
      depth: 0.4,
      curveSegments: 8,
      steps: 1,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.08,
      bevelSegments: 2,
    });
    g.center();
    return g;
  }, []);

  useFrame((_, delta) => {
    const g = root.current;
    if (!g) return;
    entered.current = Math.min(1, entered.current + delta * 1.5);
    const e = 1 - Math.pow(1 - entered.current, 3);
    g.scale.setScalar(0.55 + e * 0.45);

    const t = clock.elapsedTime;
    g.position.y = paused ? 0 : Math.sin(t * 1.1) * 0.12;
    const tx = paused ? 0.25 : pointer.x * 0.55 + Math.sin(t * 0.5) * 0.12;
    const ty = paused ? 0 : -pointer.y * 0.4;
    g.rotation.y += (tx - g.rotation.y) * 0.06;
    g.rotation.x += (ty - g.rotation.x) * 0.06;

    if (shieldMat.current)
      shieldMat.current.emissiveIntensity +=
        ((hovered ? 0.75 : 0.34) - shieldMat.current.emissiveIntensity) * 0.1;
    if (sweep.current) {
      sweep.current.position.x = Math.sin(t * 1.7) * 3;
      sweep.current.position.y = Math.cos(t * 1.2) * 2;
      sweep.current.intensity += ((hovered ? 42 : 15) - sweep.current.intensity) * 0.08;
    }
  });

  return (
    <group
      ref={root}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <pointLight ref={sweep} position={[3, 2, 3]} intensity={15} color="#93C5FD" />

      {/* shield */}
      <mesh geometry={shieldGeo}>
        <meshStandardMaterial
          ref={shieldMat}
          color="#2563EB"
          metalness={0.72}
          roughness={0.22}
          envMapIntensity={0.85}
          emissive="#2563EB"
          emissiveIntensity={0.34}
        />
      </mesh>

      {/* checkmark: two beveled bars, raised proud of the shield face */}
      <group position={[-0.08, -0.05, 0.34]}>
        <mesh position={[-0.42, -0.18, 0]} rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[0.28, 0.95, 0.26]} />
          <meshStandardMaterial color="#F8FAFC" metalness={0.2} roughness={0.4} emissive="#93C5FD" emissiveIntensity={0.1} />
        </mesh>
        <mesh position={[0.28, 0.01, 0]} rotation={[0, 0, -Math.PI / 3.8]}>
          <boxGeometry args={[0.28, 1.3, 0.26]} />
          <meshStandardMaterial color="#F8FAFC" metalness={0.2} roughness={0.4} emissive="#93C5FD" emissiveIntensity={0.1} />
        </mesh>
      </group>
    </group>
  );
}

/** Faint blue dust for depth. */
function Dust({ count = 240, paused }: { count?: number; paused: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 9;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6 - 2;
    }
    return arr;
  }, [count]);
  useFrame((_, delta) => {
    if (ref.current && !paused) ref.current.rotation.z += delta * 0.01;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} count={count} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#60A5FA" transparent opacity={0.5} sizeAttenuation />
    </points>
  );
}

export function Logo3D() {
  const reduce = !!useReducedMotion();
  return (
    <Canvas
      className="t101__canvas"
      dpr={[1, 1.7]}
      camera={{ position: [0, 0, 6], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 5, 5]} intensity={2} color="#F8FAFC" />
      <pointLight position={[-5, 2, 4]} intensity={42} color="#2563EB" />
      <pointLight position={[4, -3, 3]} intensity={16} color="#93C5FD" />
      {/* studio env built from light cards (no HDR file, works offline) for
          gentle metallic reflections across the shield */}
      <Environment resolution={256}>
        <Lightformer intensity={2.4} color="#2563EB" position={[-4, 2, 3]} scale={[6, 6, 1]} />
        <Lightformer intensity={1.6} color="#93C5FD" position={[4, -1, 2]} scale={[5, 5, 1]} />
        <Lightformer intensity={1.1} color="#F8FAFC" position={[0, 4, -2]} scale={[9, 3, 1]} />
      </Environment>
      <LogoMark paused={reduce} />
      <Dust paused={reduce} />
    </Canvas>
  );
}
