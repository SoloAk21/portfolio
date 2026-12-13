import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import Orbit from "./Orbit";

/**
 * The hero's 3D room: a developer's corner built from primitives (no
 * downloaded models), lit like a late-night studio, with dust drifting
 * through the light.
 */

function B({ p, s, c, e, ei = 1, r = [0, 0, 0], rough = 0.8, metal = 0 }) {
  return (
    <mesh position={p} rotation={r} castShadow receiveShadow>
      <boxGeometry args={s} />
      <meshStandardMaterial color={c} emissive={e ?? "#000"} emissiveIntensity={e ? ei : 0} roughness={rough} metalness={metal} />
    </mesh>
  );
}

function Cyl({ p, args, c, e, ei = 1, r = [0, 0, 0] }) {
  return (
    <mesh position={p} rotation={r} castShadow>
      <cylinderGeometry args={args} />
      <meshStandardMaterial color={c} emissive={e ?? "#000"} emissiveIntensity={e ? ei : 0} roughness={0.7} />
    </mesh>
  );
}

const BOOKS = ["#e85d75", "#f2c14e", "#5fb49c", "#8d6cff", "#f78154", "#4d9de0", "#e15554"];

function Screen() {
  // a slowly scrolling "code" glow on the monitor
  const mat = useRef(null);
  useFrame(({ clock }) => {
    if (mat.current) mat.current.emissiveIntensity = 1.6 + Math.sin(clock.elapsedTime * 2) * 0.15;
  });
  return (
    <group position={[0, 1.58, -1.69]}>
      <mesh>
        <planeGeometry args={[1.02, 0.56]} />
        <meshStandardMaterial ref={mat} color="#0b1020" emissive="#3c6cff" emissiveIntensity={1.6} />
      </mesh>
      {/* code lines */}
      {[0.18, 0.1, 0.02, -0.06, -0.14, -0.2].map((y, i) => (
        <mesh key={i} position={[-0.42 + (i % 3) * 0.05 + ((i * 0.13) % 0.2) / 2, y, 0.002]}>
          <planeGeometry args={[0.25 + ((i * 37) % 30) / 100, 0.025]} />
          <meshBasicMaterial color={["#9ae6ff", "#ffd28a", "#c9a7ff", "#9ae6ff", "#7cffc4", "#ffd28a"][i]} />
        </mesh>
      ))}
    </group>
  );
}

function Room() {
  return (
    <group>
      {/* shell */}
      <B p={[0, -0.05, 0]} s={[4.2, 0.1, 4.2]} c="#2a1f3d" />
      <B p={[0, 1.3, -2.1]} s={[4.2, 2.7, 0.1]} c="#3a2a5a" />
      <B p={[-2.1, 1.3, 0]} s={[0.1, 2.7, 4.2]} c="#33244f" />
      {/* skirting + LED strip */}
      <B p={[0, 2.62, -2.03]} s={[4.1, 0.04, 0.04]} c="#ff5fd2" e="#ff5fd2" ei={3} />
      <B p={[-2.03, 2.62, 0]} s={[0.04, 0.04, 4.1]} c="#ff5fd2" e="#ff5fd2" ei={3} />
      {/* rug */}
      <B p={[0.3, 0.01, 0.4]} s={[2.4, 0.02, 1.8]} c="#7a3b69" />
      <B p={[0.3, 0.02, 0.4]} s={[2.0, 0.02, 1.4]} c="#a14c86" />

      {/* desk */}
      <B p={[0, 0.95, -1.55]} s={[2.2, 0.08, 0.85]} c="#c7925c" rough={0.6} />
      {[
        [-1.02, -1.9],
        [1.02, -1.9],
        [-1.02, -1.2],
        [1.02, -1.2],
      ].map(([x, z], i) => (
        <B key={i} p={[x, 0.46, z]} s={[0.07, 0.92, 0.07]} c="#2b2b2b" metal={0.4} />
      ))}
      {/* monitor */}
      <B p={[0, 1.13, -1.75]} s={[0.08, 0.3, 0.08]} c="#1a1a1a" metal={0.5} />
      <B p={[0, 1.0, -1.75]} s={[0.4, 0.02, 0.22]} c="#1a1a1a" metal={0.5} />
      <B p={[0, 1.58, -1.73]} s={[1.12, 0.66, 0.05]} c="#111" metal={0.3} />
      <Screen />
      {/* keyboard, mouse, mug */}
      <B p={[-0.05, 1.0, -1.32]} s={[0.66, 0.03, 0.2]} c="#e8e8ee" />
      <B p={[0.48, 1.0, -1.32]} s={[0.08, 0.03, 0.12]} c="#e8e8ee" />
      <Cyl p={[-0.78, 1.06, -1.45]} args={[0.07, 0.06, 0.15, 16]} c="#f2c14e" />
      {/* laptop */}
      <B p={[0.82, 1.0, -1.55]} s={[0.46, 0.02, 0.32]} c="#b9bcc6" metal={0.6} rough={0.3} />
      <B p={[0.82, 1.15, -1.72]} s={[0.46, 0.3, 0.02]} r={[-0.25, 0, 0]} c="#b9bcc6" e="#7cffc4" ei={0.25} metal={0.6} rough={0.3} />

      {/* chair */}
      <B p={[0, 0.55, -0.72]} s={[0.62, 0.08, 0.6]} c="#191926" />
      <B p={[0, 0.98, -0.44]} s={[0.62, 0.78, 0.08]} r={[-0.1, 0, 0]} c="#191926" />
      <Cyl p={[0, 0.3, -0.72]} args={[0.035, 0.035, 0.5, 10]} c="#555" />
      <Cyl p={[0, 0.04, -0.72]} args={[0.3, 0.3, 0.04, 20]} c="#333" />

      {/* shelf with books */}
      {[1.35, 1.85].map((y) => (
        <B key={y} p={[-1.88, y, -0.4]} s={[0.3, 0.04, 1.4]} c="#c7925c" />
      ))}
      {BOOKS.map((c, i) => (
        <B key={c} p={[-1.88, 1.52, -0.98 + i * 0.13]} s={[0.22, 0.3 - (i % 3) * 0.04, 0.1]} c={c} />
      ))}
      {BOOKS.slice(0, 4).map((c, i) => (
        <B key={`t${c}`} p={[-1.88, 2.0, -0.2 + i * 0.13]} s={[0.22, 0.26 - (i % 2) * 0.05, 0.1]} c={c} />
      ))}
      <Cyl p={[-1.88, 2.0, -0.85]} args={[0.08, 0.08, 0.22, 12]} c="#5fb49c" />

      {/* window on the left wall */}
      <B p={[-2.04, 1.55, 1.05]} s={[0.04, 1.0, 1.1]} c="#1b1530" e="#ffb86b" ei={0.7} />
      <B p={[-2.02, 1.55, 1.05]} s={[0.05, 1.04, 0.05]} c="#e8e0d0" />
      <B p={[-2.02, 1.55, 1.05]} s={[0.05, 0.05, 1.14]} c="#e8e0d0" />

      {/* posters on the back wall */}
      <B p={[1.3, 1.85, -2.04]} s={[0.7, 0.9, 0.02]} c="#0f3d3e" e="#24c2b0" ei={0.35} />
      <B p={[1.3, 1.85, -2.025]} s={[0.4, 0.4, 0.01]} r={[0, 0, Math.PI / 4]} c="#ffd28a" e="#ffd28a" ei={0.6} />
      <B p={[-1.0, 1.95, -2.04]} s={[0.55, 0.4, 0.02]} c="#f78154" e="#f78154" ei={0.25} />

      {/* floor lamp */}
      <Cyl p={[1.65, 0.03, -1.55]} args={[0.18, 0.2, 0.05, 20]} c="#222" />
      <Cyl p={[1.65, 0.85, -1.55]} args={[0.025, 0.025, 1.65, 8]} c="#222" />
      <Cyl p={[1.65, 1.75, -1.55]} args={[0.14, 0.24, 0.26, 20]} c="#ffe1a8" e="#ffcf7a" ei={1.4} />
      <pointLight position={[1.65, 1.6, -1.45]} intensity={6} distance={4} color="#ffcf7a" />

      {/* plant */}
      <Cyl p={[1.6, 0.2, 1.4]} args={[0.2, 0.15, 0.4, 16]} c="#e8e0d0" />
      {[
        [0, 0.6, 0, 0.28],
        [0.15, 0.78, 0.05, 0.2],
        [-0.12, 0.8, -0.05, 0.22],
        [0.02, 0.98, 0, 0.16],
      ].map(([x, y, z, r], i) => (
        <mesh key={i} position={[1.6 + x, y, 1.4 + z]} castShadow>
          <icosahedronGeometry args={[r, 0]} />
          <meshStandardMaterial color={i % 2 ? "#3e9e5a" : "#2f7d47"} flatShading />
        </mesh>
      ))}
    </group>
  );
}

function Dust({ count = 90 }) {
  const ref = useRef(null);
  const { pos, speed } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const speed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos.set([(Math.random() - 0.5) * 9, Math.random() * 7, (Math.random() - 0.5) * 9], i * 3);
      speed[i] = 0.08 + Math.random() * 0.2;
    }
    return { pos, speed };
  }, [count]);
  useFrame((_, dt) => {
    const a = ref.current?.geometry.attributes.position;
    if (!a) return;
    for (let i = 0; i < count; i++) {
      let y = a.array[i * 3 + 1] - speed[i] * dt;
      if (y < -0.5) y = 6.5;
      a.array[i * 3 + 1] = y;
    }
    a.needsUpdate = true;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[pos, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#ffffff" size={0.05} sizeAttenuation transparent opacity={0.8} depthWrite={false} />
    </points>
  );
}

export default function HeroExperience({ mobile, tablet, active = true }) {
  return (
    <Canvas
      shadows
      dpr={[1, mobile ? 1.25 : 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 3, 11], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.35} color="#b9a8ff" />
      <spotLight position={[2, 6, 4]} angle={0.5} penumbra={0.6} intensity={60} color="#ffffff" castShadow />
      <spotLight position={[-4, 5, 2]} angle={0.5} penumbra={0.8} intensity={40} color="#7b5cff" />
      <pointLight position={[0, 2.4, -1.6]} intensity={5} distance={3.5} color="#ff5fd2" />
      <pointLight position={[0, 1.6, -1.2]} intensity={3} distance={2.5} color="#3c6cff" />
      <Orbit minPolarAngle={Math.PI / 5} maxPolarAngle={Math.PI / 2} />
      <group scale={mobile ? 1.15 : tablet ? 1.1 : 1.25} position={[0, mobile ? -2.2 : -2.6, 0]} rotation={[0, -Math.PI / 4, 0]}>
        <Room />
      </group>
      <Dust />
    </Canvas>
  );
}
