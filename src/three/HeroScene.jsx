import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AdditiveBlending, NormalBlending } from "three";
import { gsap } from "../lib/gsap";
import { crossPoints } from "./pattern";
import { cssColor } from "./color";

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uProgress;
  uniform float uScroll;
  uniform vec2 uMouse;
  uniform float uSize;
  uniform float uPixelRatio;
  attribute vec3 aScatter;
  attribute float aRand;
  attribute float aWeight;
  varying float vRand;
  varying float vWeight;
  varying float vHeat;

  float easeOutExpo(float t) { return t >= 1.0 ? 1.0 : 1.0 - pow(2.0, -10.0 * t); }

  void main() {
    float delay = aWeight * 0.35 + aRand * 0.15;
    float p = easeOutExpo(clamp((uProgress - delay) / (1.0 - 0.5), 0.0, 1.0));
    vec3 pos = mix(aScatter, position, p);

    // idle breathing: the weave never fully rests
    pos.z += sin(uTime * 0.7 + aRand * 6.2831) * 0.035;
    pos.xy += vec2(cos(uTime * 0.5 + aRand * 12.0), sin(uTime * 0.6 + aRand * 9.0)) * 0.0025;

    // pointer pushes the threads apart
    vec2 d = pos.xy - uMouse;
    float heat = 1.0 - smoothstep(0.0, 0.5, length(d));
    pos.xy += normalize(d + 1e-4) * heat * 0.18;
    pos.z += heat * 0.45;

    // leaving the hero unravels the cross
    pos = mix(pos, aScatter * 1.4 + vec3(0.0, 0.0, 1.0), smoothstep(0.0, 1.0, uScroll));

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixelRatio * (0.75 + aRand * 0.5) * (1.0 + heat * 1.2) / -mv.z;
    vRand = aRand;
    vWeight = aWeight;
    vHeat = heat;
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uAccent;
  uniform vec3 uEmber;
  uniform vec3 uInk;
  uniform float uAlpha;
  varying float vRand;
  varying float vWeight;
  varying float vHeat;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = 1.0 - smoothstep(0.1, 0.5, d);
    vec3 col = mix(uInk, uAccent, smoothstep(0.15, 0.6, vWeight));
    col = mix(col, uEmber, step(0.94, vRand));
    col = mix(col, uEmber, vHeat * 0.6);
    gl_FragColor = vec4(col, a * uAlpha);
  }
`;

function Weave({ density, introDone, theme, pointer, scrollRef }) {
  const material = useRef(null);
  const group = useRef(null);
  const { gl, size } = useThree();

  const geometry = useMemo(() => {
    const pts = crossPoints(density);
    const n = pts.length;
    const pos = new Float32Array(n * 3);
    const scatter = new Float32Array(n * 3);
    const rand = new Float32Array(n);
    const weight = new Float32Array(n);
    pts.forEach((p, i) => {
      pos.set([p.x, p.y, (Math.random() - 0.5) * 0.06], i * 3);
      const r = 1.6 + Math.random() * 2.4;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      scatter.set([r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th), r * Math.cos(ph) - 1], i * 3);
      rand[i] = Math.random();
      weight[i] = p.w;
    });
    return { pos, scatter, rand, weight, n };
  }, [density]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: { x: 9, y: 9 } },
      uSize: { value: 26 },
      uPixelRatio: { value: 1 },
      uAccent: { value: cssColor("--accent") },
      uEmber: { value: cssColor("--ember") },
      uInk: { value: cssColor("--ink") },
      uAlpha: { value: 1 },
    }),
    []
  );

  // R3F copies the uniforms prop onto the material, so always write to the live ones.
  const live = () => material.current?.uniforms;

  useEffect(() => {
    const u = live();
    if (!u) return;
    u.uPixelRatio.value = gl.getPixelRatio();
    u.uSize.value = size.width < 640 ? 22 : 28;
  }, [gl, size]);

  // Re-read the palette whenever the theme flips.
  useEffect(() => {
    const u = live();
    if (!u) return;
    u.uAccent.value = cssColor("--accent");
    u.uEmber.value = cssColor("--ember");
    u.uInk.value = cssColor("--ink");
    u.uAlpha.value = theme === "light" ? 0.95 : 0.9;
    {
      material.current.blending = theme === "light" ? NormalBlending : AdditiveBlending;
      material.current.needsUpdate = true;
    }
  }, [theme]);

  useEffect(() => {
    const u = live();
    if (!introDone || !u) return;
    const tw = gsap.to(u.uProgress, { value: 1.6, duration: 2.6, ease: "power2.out" });
    return () => tw.kill();
  }, [introDone]);

  useFrame((state, delta) => {
    const uniforms = live();
    if (!uniforms) return;
    uniforms.uTime.value += delta;
    uniforms.uScroll.value += (scrollRef.current - uniforms.uScroll.value) * Math.min(1, delta * 6);
    // pointer in pattern space (the group sits at scale 1, camera z 3.2)
    const target = pointer.current;
    const v = state.viewport;
    // Until the visitor moves the pointer, keep the parting effect off the motif.
    const mx = target.active ? (target.x * v.width) / 2 : 9;
    const my = target.active ? (target.y * v.height) / 2 : 9;
    const m = uniforms.uMouse.value;
    m.x += (mx - m.x) * Math.min(1, delta * 8);
    m.y += (my - m.y) * Math.min(1, delta * 8);
    if (group.current) {
      group.current.rotation.y += (target.x * 0.35 - group.current.rotation.y) * Math.min(1, delta * 3);
      group.current.rotation.x += (-target.y * 0.25 - group.current.rotation.x) * Math.min(1, delta * 3);
      group.current.rotation.z = Math.sin(uniforms.uTime.value * 0.08) * 0.04;
    }
  });

  return (
    <group ref={group}>
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[geometry.pos, 3]} />
          <bufferAttribute attach="attributes-aScatter" args={[geometry.scatter, 3]} />
          <bufferAttribute attach="attributes-aRand" args={[geometry.rand, 1]} />
          <bufferAttribute attach="attributes-aWeight" args={[geometry.weight, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={material}
          vertexShader={vertex}
          fragmentShader={fragment}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={AdditiveBlending}
        />
      </points>
    </group>
  );
}

/**
 * The hero's signature: an Ethiopian cross woven from particles. It
 * assembles after the preloader, parts around the pointer and unravels
 * as you scroll away. Pauses whenever it is off screen.
 */
export default function HeroScene({ tier, active, introDone, theme, sectionRef }) {
  const pointer = useRef({ x: 0, y: 0, active: false });
  const scrollRef = useRef(0);

  useEffect(() => {
    const move = (e) => {
      if (e.pointerType !== "mouse") return;
      pointer.current.active = true;
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move, { passive: true });
    const tick = () => {
      const el = sectionRef.current;
      if (el) scrollRef.current = Math.min(1, Math.max(0, window.scrollY / (el.offsetHeight * 0.9)));
    };
    gsap.ticker.add(tick);
    return () => {
      window.removeEventListener("pointermove", move);
      gsap.ticker.remove(tick);
    };
  }, [sectionRef]);

  const density = tier === "high" ? 0.016 : tier === "mid" ? 0.022 : 0.03;
  return (
    <Canvas
      dpr={[1, tier === "high" ? 1.75 : 1.25]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 3.5], fov: 45 }}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <Weave density={density} introDone={introDone} theme={theme} pointer={pointer} scrollRef={scrollRef} />
    </Canvas>
  );
}
