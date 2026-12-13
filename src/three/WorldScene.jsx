import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AdditiveBlending, NormalBlending } from "three";
import { gsap, ScrollTrigger } from "../lib/gsap";
import { crossPoints } from "./pattern";
import { field, glyph, resample, sphere } from "./shapes";
import { cssColor } from "./color";

/**
 * One particle field that lives behind the whole page and changes shape with
 * each chapter: the cross (hero), a globe (about), code brackets (stack), a
 * rolling field (work) and the cross again (contact). A single number, the
 * chapter, drives shape, placement, tilt and opacity so they always agree.
 */

const SECTIONS = ["home", "about", "stack", "work", "contact"];
//              x (fraction of half width), y, scale, tilt, alpha
const POSE = [
  [0.42, 0.04, 1.0, 0.0, 1.0],
  [0.6, 0.0, 1.05, 0.0, 0.6],
  [0.0, 0.05, 1.1, 0.0, 0.3],
  [0.0, -0.15, 1.0, 0.42, 0.32],
  [0.55, 0.05, 0.8, 0.0, 0.6],
];

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uIntro;
  uniform float uChapter;
  uniform vec2 uMouse;
  uniform float uSize;
  uniform float uPixelRatio;
  attribute vec3 aScatter;
  attribute vec3 aSphere;
  attribute vec3 aGlyph;
  attribute vec3 aField;
  attribute float aRand;
  attribute float aWeight;
  varying float vRand;
  varying float vWeight;
  varying float vHeat;

  float easeOutExpo(float t) { return t >= 1.0 ? 1.0 : 1.0 - pow(2.0, -10.0 * t); }

  mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

  vec3 shape(float k) {
    if (k < 0.5) return position;
    if (k < 1.5) {
      vec3 p = aSphere;
      p.xz = rot(uTime * 0.18) * p.xz;
      p.yz = rot(0.35) * p.yz;
      return p;
    }
    if (k < 2.5) return aGlyph;
    if (k < 3.5) {
      vec3 p = aField;
      p.y += sin(p.x * 2.2 + uTime * 0.9) * 0.12 + cos(p.z * 3.0 + uTime * 0.7) * 0.08;
      return p;
    }
    return position;
  }

  void main() {
    // Each particle leaves a little early or late, so a morph reads as a flock.
    float c = clamp(uChapter + (aRand - 0.5) * 0.35, 0.0, 4.0);
    float i = floor(c);
    float f = smoothstep(0.0, 1.0, fract(c));
    vec3 pos = mix(shape(i), shape(i + 1.0), f);

    // mid-morph swirl
    float swirl = sin(f * 3.14159);
    pos.xy += vec2(sin(aRand * 40.0 + uTime), cos(aRand * 31.0 + uTime)) * swirl * 0.35;
    pos.z += swirl * (aRand - 0.5) * 1.2;

    // assemble out of the dark after the preloader
    float delay = aWeight * 0.35 + aRand * 0.15;
    float p = easeOutExpo(clamp((uIntro - delay) / 0.5, 0.0, 1.0));
    pos = mix(aScatter, pos, p);

    // idle breathing
    pos.z += sin(uTime * 0.7 + aRand * 6.2831) * 0.03;

    // the pointer parts the threads
    vec2 d = pos.xy - uMouse;
    float heat = 1.0 - smoothstep(0.0, 0.45, length(d));
    pos.xy += normalize(d + 1e-4) * heat * 0.16;
    pos.z += heat * 0.4;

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

/** Map the scroll position to a chapter number between 0 and 4. */
function useChapter() {
  const chapter = useRef(0);
  const fade = useRef(1);
  useEffect(() => {
    let tops = [];
    let footer = Infinity;
    const measure = () => {
      const f = document.querySelector("footer");
      footer = f ? f.getBoundingClientRect().top + window.scrollY : Infinity;
      tops = SECTIONS.map((id) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + window.scrollY : Infinity;
      });
    };
    const tick = () => {
      if (!tops.length) measure();
      const mid = window.scrollY + window.innerHeight * 0.55;
      let i = 0;
      while (i < tops.length - 1 && mid >= tops[i + 1]) i++;
      const span = (tops[i + 1] ?? tops[i] + 1) - tops[i];
      const frac = i >= tops.length - 1 ? 0 : Math.min(1, Math.max(0, (mid - tops[i]) / span));
      // hold each shape, then morph over the last stretch before the next chapter
      chapter.current = i + gsap.utils.clamp(0, 1, (frac - 0.55) / 0.45);
      // bow out as the footer arrives
      fade.current = gsap.utils.clamp(0, 1, (footer - (window.scrollY + window.innerHeight * 0.6)) / (window.innerHeight * 0.4));
    };
    measure();
    ScrollTrigger.addEventListener("refresh", measure);
    gsap.ticker.add(tick);
    return () => {
      ScrollTrigger.removeEventListener("refresh", measure);
      gsap.ticker.remove(tick);
    };
  }, []);
  return { chapter, fade };
}

function Field({ density, introDone, theme, pointer, chapterRef, fadeRef }) {
  const material = useRef(null);
  const group = useRef(null);
  const smooth = useRef(0);
  const { gl, size } = useThree();

  const geometry = useMemo(() => {
    const pts = crossPoints(density);
    const n = pts.length;
    const pos = resample(pts, n);
    const weight = new Float32Array(n);
    const scatter = new Float32Array(n * 3);
    const rand = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const x = pos[i * 3];
      const y = pos[i * 3 + 1];
      weight[i] = Math.min(1, Math.hypot(x, y) / 1.1);
      const r = 1.6 + Math.random() * 2.4;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      scatter.set([r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th), r * Math.cos(ph) - 1], i * 3);
      rand[i] = Math.random();
    }
    return {
      n,
      pos,
      weight,
      scatter,
      rand,
      sphere: sphere(n),
      glyph: glyph("</>", n),
      field: field(n),
    };
  }, [density]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uIntro: { value: 0 },
      uChapter: { value: 0 },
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
    u.uSize.value = size.width < 1100 ? 21 : 24;
  }, [gl, size]);

  useEffect(() => {
    const u = live();
    if (!u) return;
    u.uAccent.value = cssColor("--accent");
    u.uEmber.value = cssColor("--ember");
    u.uInk.value = cssColor("--ink");
    material.current.blending = theme === "light" ? NormalBlending : AdditiveBlending;
    material.current.needsUpdate = true;
  }, [theme]);

  useEffect(() => {
    const u = live();
    if (!introDone || !u) return;
    const tw = gsap.to(u.uIntro, { value: 1.6, duration: 2.6, ease: "power2.out" });
    return () => tw.kill();
  }, [introDone]);

  useFrame((state, delta) => {
    const u = live();
    const g = group.current;
    if (!u || !g) return;
    const k = Math.min(1, delta * 4);
    u.uTime.value += delta;
    smooth.current += (chapterRef.current - smooth.current) * k;
    const c = smooth.current;
    u.uChapter.value = c;

    // interpolate the pose for the current chapter
    const i = Math.min(3, Math.floor(c));
    const f = gsap.parseEase("power2.inOut")(c - i);
    const pose = POSE[i].map((v, j) => v + (POSE[i + 1][j] - v) * f);
    const v = state.viewport;
    g.position.x = pose[0] * (v.width / 2);
    g.position.y = pose[1] * (v.height / 2);
    g.scale.setScalar(pose[2]);
    u.uAlpha.value = pose[4] * fadeRef.current * (theme === "light" ? 1 : 0.92);

    // pointer in the group's local space
    const ptr = pointer.current;
    const mx = ptr.active ? ((ptr.x * v.width) / 2 - g.position.x) / pose[2] : 9;
    const my = ptr.active ? ((ptr.y * v.height) / 2 - g.position.y) / pose[2] : 9;
    const m = u.uMouse.value;
    m.x += (mx - m.x) * Math.min(1, delta * 8);
    m.y += (my - m.y) * Math.min(1, delta * 8);

    g.rotation.x += (pose[3] - ptr.y * 0.2 - g.rotation.x) * Math.min(1, delta * 3);
    g.rotation.y += (ptr.x * 0.3 - g.rotation.y) * Math.min(1, delta * 3);
    g.rotation.z = Math.sin(u.uTime.value * 0.08) * 0.04;
  });

  return (
    <group ref={group}>
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[geometry.pos, 3]} />
          <bufferAttribute attach="attributes-aScatter" args={[geometry.scatter, 3]} />
          <bufferAttribute attach="attributes-aSphere" args={[geometry.sphere, 3]} />
          <bufferAttribute attach="attributes-aGlyph" args={[geometry.glyph, 3]} />
          <bufferAttribute attach="attributes-aField" args={[geometry.field, 3]} />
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

export default function WorldScene({ introDone, theme }) {
  const pointer = useRef({ x: 0, y: 0, active: false });
  const { chapter, fade } = useChapter();

  useEffect(() => {
    const move = (e) => {
      if (e.pointerType !== "mouse") return;
      pointer.current.active = true;
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 3.6], fov: 45 }}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <Field density={0.016} introDone={introDone} theme={theme} pointer={pointer} chapterRef={chapter} fadeRef={fade} />
    </Canvas>
  );
}
