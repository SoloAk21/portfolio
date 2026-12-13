import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { TextureLoader, SRGBColorSpace } from "three";
import { gsap } from "../lib/gsap";

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// A woven ripple that follows the pointer, with a slight chromatic split.
const fragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec2 uMouse;
  uniform float uHover;
  uniform float uTime;
  uniform float uImageAspect;
  uniform float uPlaneAspect;
  varying vec2 vUv;

  vec2 cover(vec2 uv) {
    vec2 s = vec2(min(uPlaneAspect / uImageAspect, 1.0), min(uImageAspect / uPlaneAspect, 1.0));
    return vec2(uv.x * s.x + (1.0 - s.x) * 0.5, uv.y * s.y + (1.0 - s.y));
  }

  void main() {
    vec2 uv = vUv;
    vec2 d = uv - uMouse;
    float dist = length(d * vec2(uPlaneAspect, 1.0));
    float ring = sin(dist * 38.0 - uTime * 4.0) * exp(-dist * 6.0);
    uv += normalize(d + 1e-4) * ring * 0.012 * uHover;
    uv.x += sin(uv.y * 60.0 + uTime) * 0.0015 * uHover;
    float shift = 0.006 * uHover * exp(-dist * 4.0);
    vec2 cuv = cover(uv);
    vec4 base = texture2D(uMap, cuv);
    float r = texture2D(uMap, cover(uv + vec2(shift, 0.0))).r;
    float b = texture2D(uMap, cover(uv - vec2(shift, 0.0))).b;
    gl_FragColor = vec4(r, base.g, b, base.a);
    #include <colorspace_fragment>
  }
`;

function Plane({ src, hover, mouse, onReady }) {
  const map = useLoader(TextureLoader, src);
  const { viewport } = useThree();
  const mat = useRef(null);

  useEffect(() => {
    map.colorSpace = SRGBColorSpace;
    onReady?.();
  }, [map, onReady]);

  const uniforms = useMemo(
    () => ({
      uMap: { value: map },
      uMouse: { value: { x: 0.5, y: 0.5 } },
      uHover: { value: 0 },
      uTime: { value: 0 },
      uImageAspect: { value: map.image.width / map.image.height },
      uPlaneAspect: { value: 1 },
    }),
    [map]
  );

  useFrame((_, delta) => {
    // R3F copies the uniforms prop onto the material; write to the live ones.
    const u = mat.current?.uniforms;
    if (!u) return;
    u.uTime.value += delta;
    u.uPlaneAspect.value = viewport.width / viewport.height;
    u.uHover.value = hover.current.value;
    const m = u.uMouse.value;
    m.x += (mouse.current.x - m.x) * Math.min(1, delta * 6);
    m.y += (mouse.current.y - m.y) * Math.min(1, delta * 6);
  });

  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial ref={mat} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} transparent />
    </mesh>
  );
}

/** WebGL layer over the portrait. The <img> underneath stays for a11y and as fallback. */
export default function PhotoScene({ src, hostRef, active, onReady }) {
  const hover = useRef({ value: 0 });
  const mouse = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      mouse.current.x = (e.clientX - r.left) / r.width;
      mouse.current.y = 1 - (e.clientY - r.top) / r.height;
    };
    const enter = () => gsap.to(hover.current, { value: 1, duration: 0.8, ease: "power3.out" });
    const leave = () => gsap.to(hover.current, { value: 0, duration: 1.2, ease: "power3.out" });
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
    };
  }, [hostRef]);

  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
      orthographic
      camera={{ position: [0, 0, 5], zoom: 1 }}
      gl={{ alpha: true, antialias: false }}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <Plane src={src} hover={hover} mouse={mouse} onReady={onReady} />
    </Canvas>
  );
}
