import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import Orbit from "./Orbit";

function B({ p, s, c, e, ei = 1, r = [0, 0, 0], rough = 0.7, metal = 0 }) {
  return (
    <mesh position={p} rotation={r} castShadow receiveShadow>
      <boxGeometry args={s} />
      <meshStandardMaterial color={c} emissive={e ?? "#000"} emissiveIntensity={e ? ei : 0} roughness={rough} metalness={metal} />
    </mesh>
  );
}

/** A retro desktop computer on a desk, built from primitives. */
function Computer() {
  const screen = useRef(null);
  const cursor = useRef(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (screen.current) screen.current.emissiveIntensity = 1.2 + Math.sin(t * 3) * 0.05;
    if (cursor.current) cursor.current.visible = Math.floor(t * 2) % 2 === 0;
  });
  return (
    <group>
      {/* desk */}
      <B p={[0, -0.05, 0]} s={[4.4, 0.12, 2.2]} c="#8a5a35" rough={0.55} />
      {[
        [-2.05, -0.95],
        [2.05, -0.95],
        [-2.05, 0.95],
        [2.05, 0.95],
      ].map(([x, z], i) => (
        <B key={i} p={[x, -1.1, z]} s={[0.12, 2.0, 0.12]} c="#5c3b22" />
      ))}
      {/* monitor body */}
      <B p={[0, 1.05, -0.25]} s={[1.9, 1.5, 1.3]} c="#e9e2cf" rough={0.5} />
      <B p={[0, 1.05, 0.42]} s={[1.6, 1.22, 0.06]} c="#cfc6ad" />
      <mesh position={[0, 1.08, 0.46]}>
        <planeGeometry args={[1.36, 0.98]} />
        <meshStandardMaterial ref={screen} color="#06140c" emissive="#1f8f55" emissiveIntensity={1.2} />
      </mesh>
      {/* text on screen */}
      {[0.32, 0.2, 0.08].map((y, i) => (
        <mesh key={y} position={[-0.6 + (i === 2 ? 0.08 : 0), 1.08 + y, 0.465]} >
          <planeGeometry args={[[0.9, 0.6, 0.45][i], 0.05]} />
          <meshBasicMaterial color="#b6ffd2" />
        </mesh>
      ))}
      <mesh ref={cursor} position={[-0.23, 1.16, 0.466]}>
        <planeGeometry args={[0.06, 0.05]} />
        <meshBasicMaterial color="#b6ffd2" />
      </mesh>
      <B p={[0, 0.22, -0.1]} s={[0.7, 0.12, 0.5]} c="#d8d0b9" />
      {/* keyboard */}
      <B p={[0, 0.06, 0.75]} s={[1.6, 0.08, 0.5]} r={[0.08, 0, 0]} c="#e9e2cf" />
      {Array.from({ length: 4 }).map((_, row) =>
        Array.from({ length: 12 }).map((__, col) => (
          <B key={`${row}-${col}`} p={[-0.66 + col * 0.12, 0.12, 0.6 + row * 0.1]} s={[0.09, 0.04, 0.08]} c={row === 3 && col > 3 && col < 8 ? "#cfc6ad" : "#f5f0e3"} />
        ))
      )}
      {/* mouse + mug */}
      <B p={[1.2, 0.04, 0.75]} s={[0.18, 0.07, 0.28]} c="#e9e2cf" />
      <mesh position={[-1.55, 0.18, 0.35]} castShadow>
        <cylinderGeometry args={[0.16, 0.14, 0.34, 20]} />
        <meshStandardMaterial color="#cd7c2e" />
      </mesh>
    </group>
  );
}

export default function ContactExperience({ active = true }) {
  return (
    <Canvas shadows dpr={[1, 1.5]} frameloop={active ? "always" : "never"} camera={{ position: [0, 3, 7], fov: 45 }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.55} color="#fff4e6" />
      <directionalLight position={[5, 6, 3]} intensity={2.2} color="#ffd9b3" castShadow />
      <pointLight position={[0, 1.2, 1.4]} intensity={2} distance={3} color="#3cff9a" />
      <Orbit minPolarAngle={Math.PI / 5} maxPolarAngle={Math.PI / 2.2} target={[0, 0.6, 0]} />
      <group scale={0.95} position={[0, -0.6, 0]} rotation={[0, -0.35, 0]}>
        <Computer />
      </group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.75, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <shadowMaterial opacity={0.35} />
      </mesh>
    </Canvas>
  );
}
