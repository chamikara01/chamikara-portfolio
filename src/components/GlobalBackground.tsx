import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

/**
 * A slow, dimmed node field that drifts behind all content. Kept deliberately
 * light (few hundred points, low dpr) and softened with CSS blur/opacity so it
 * reads as depth, never as detail, and never costs readability or frames.
 */
function Field({ count, paused }: { count: number; paused: boolean }) {
  const near = useRef<THREE.Points>(null);
  const far = useRef<THREE.Points>(null);

  const [pNear, pFar] = useMemo(() => {
    const make = (n: number, spread: number, depth: number) => {
      const a = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        a[i * 3] = (Math.random() - 0.5) * spread;
        a[i * 3 + 1] = (Math.random() - 0.5) * spread * 0.62;
        a[i * 3 + 2] = (Math.random() - 0.5) * depth - 2;
      }
      return a;
    };
    return [make(Math.round(count * 0.6), 26, 8), make(Math.round(count * 0.4), 34, 6)];
  }, [count]);

  useFrame((_, delta) => {
    if (paused) return;
    if (near.current) near.current.rotation.y += delta * 0.012;
    if (far.current) far.current.rotation.y -= delta * 0.006;
  });

  return (
    <group rotation={[0.18, 0, 0]}>
      <points ref={far}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[pFar, 3]} count={pFar.length / 3} />
        </bufferGeometry>
        <pointsMaterial size={0.03} color="#334155" transparent opacity={0.7} sizeAttenuation />
      </points>
      <points ref={near}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[pNear, 3]} count={pNear.length / 3} />
        </bufferGeometry>
        <pointsMaterial size={0.05} color="#2563EB" transparent opacity={0.55} sizeAttenuation />
      </points>
    </group>
  );
}

export function GlobalBackground() {
  const reduce = !!useReducedMotion();
  return (
    <div className="global-bg" aria-hidden>
      <Canvas
        dpr={[0.75, 1.3]}
        camera={{ position: [0, 0, 9], fov: 55 }}
        gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
        frameloop={reduce ? "demand" : "always"}
      >
        <Field count={640} paused={reduce} />
      </Canvas>
    </div>
  );
}
