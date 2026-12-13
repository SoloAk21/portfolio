import { useEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

/** Minimal OrbitControls for R3F (we don't ship drei). */
export default function Orbit({ enableZoom = false, minPolarAngle = Math.PI / 5, maxPolarAngle = Math.PI / 2, autoRotate = false, target = [0, 0, 0], minDistance, maxDistance }) {
  const { camera, gl, invalidate } = useThree();
  const controls = useMemo(() => new OrbitControls(camera, gl.domElement), [camera, gl]);

  useEffect(() => {
    controls.enablePan = false;
    controls.enableZoom = enableZoom;
    controls.enableDamping = true;
    controls.minPolarAngle = minPolarAngle;
    controls.maxPolarAngle = maxPolarAngle;
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 0.6;
    if (minDistance) controls.minDistance = minDistance;
    if (maxDistance) controls.maxDistance = maxDistance;
    controls.target.set(...target);
    // let the page scroll on touch screens: only rotate on a horizontal drag
    gl.domElement.style.touchAction = "pan-y";
    const onChange = () => invalidate();
    controls.addEventListener("change", onChange);
    return () => {
      controls.removeEventListener("change", onChange);
      controls.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [controls]);

  useFrame(() => controls.update());
  return null;
}
