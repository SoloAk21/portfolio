import { useMemo, useRef } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Canvas, useFrame } from "@react-three/fiber";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { Box3, ExtrudeGeometry, Vector3 } from "three";

/** Extrude a react-icons glyph into a floating 3D logo. */
function Logo({ icon, color }) {
  const group = useRef(null);
  const geometries = useMemo(() => {
    const Icon = icon;
    const svg = renderToStaticMarkup(<Icon />);
    const data = new SVGLoader().parse(svg);
    const geos = [];
    data.paths.forEach((path) => {
      SVGLoader.createShapes(path).forEach((shape) => {
        geos.push(new ExtrudeGeometry(shape, { depth: 3, bevelEnabled: true, bevelThickness: 0.6, bevelSize: 0.35, bevelSegments: 3, curveSegments: 10 }));
      });
    });
    // centre and normalise
    const box = new Box3();
    geos.forEach((g) => {
      g.computeBoundingBox();
      box.union(g.boundingBox);
    });
    const c = box.getCenter(new Vector3());
    const s = box.getSize(new Vector3());
    const k = 2.2 / Math.max(s.x, s.y);
    geos.forEach((g) => {
      g.translate(-c.x, -c.y, -c.z);
      g.scale(k, -k, k); // SVG y points down
    });
    return geos;
  }, [icon]);

  useFrame(({ clock }) => {
    const g = group.current;
    if (!g) return;
    const t = clock.elapsedTime;
    g.rotation.y = Math.sin(t * 0.8) * 0.6;
    g.position.y = Math.sin(t * 1.4) * 0.12;
  });

  return (
    <group ref={group}>
      {geometries.map((g, i) => (
        <mesh key={i} geometry={g}>
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} roughness={0.35} metalness={0.1} side={2} />
        </mesh>
      ))}
    </group>
  );
}

export default function TechIcon({ icon, color, active }) {
  return (
    <Canvas dpr={[1, 1.5]} frameloop={active ? "always" : "never"} camera={{ position: [0, 0, 5], fov: 45 }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={1.4} />
      <directionalLight position={[5, 5, 5]} intensity={2.4} />
      <pointLight position={[-4, -2, 3]} intensity={8} color={color} />
      <Logo icon={icon} color={color} />
    </Canvas>
  );
}
