import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export function CameraRig({ scrollProgress = 0, warpFactor = 1.0 }) {
  const { camera } = useThree();
  const mouseRef = useRef({ x: 0, y: 0 });
  const currentPosRef = useRef(new THREE.Vector3(0, 0, 8));
  const currentTargetRef = useRef(new THREE.Vector3(0, 0, 0));

  // Define 3D flight path spline waypoints
  const { posCurve, targetCurve } = useMemo(() => {
    const posPoints = [
      new THREE.Vector3(0, 0, 8),          // 0.00 Hero Quantum Core
      new THREE.Vector3(1.5, 0.8, -6),     // 0.12 Warp transition 1
      new THREE.Vector3(-2.8, 1.2, -18),   // 0.22 About Holo-Station
      new THREE.Vector3(-1.0, -0.5, -38),  // 0.35 Transition 2
      new THREE.Vector3(0.5, 1.0, -56),    // 0.45 Events Constellation
      new THREE.Vector3(1.8, -0.6, -78),   // 0.58 Transition 3
      new THREE.Vector3(0, 0.8, -92),      // 0.68 Speakers Hall of Titans
      new THREE.Vector3(-1.2, 1.5, -118),  // 0.78 Transition 4
      new THREE.Vector3(0, 2.5, -130),     // 0.85 Sponsors Matrix Grid
      new THREE.Vector3(0, 0.5, -155),     // 0.92 Approaching Airlock
      new THREE.Vector3(0, 0.0, -172),     // 1.00 Docking Bay Command Deck
    ];

    const targetPoints = [
      new THREE.Vector3(0, 0, 0),          // 0.00
      new THREE.Vector3(0, 0, -15),        // 0.12
      new THREE.Vector3(0, 0, -25),        // 0.22
      new THREE.Vector3(0, 0, -45),        // 0.35
      new THREE.Vector3(0, 0, -68),        // 0.45
      new THREE.Vector3(0, 0, -85),        // 0.58
      new THREE.Vector3(0, 0, -112),       // 0.68
      new THREE.Vector3(0, 0, -125),       // 0.78
      new THREE.Vector3(0, 0, -145),       // 0.85
      new THREE.Vector3(0, 0, -168),       // 0.92
      new THREE.Vector3(0, 0, -195),       // 1.00
    ];

    return {
      posCurve: new THREE.CatmullRomCurve3(posPoints),
      targetCurve: new THREE.CatmullRomCurve3(targetPoints),
    };
  }, []);

  // Track mouse coordinates for subtle parallax
  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame((state, delta) => {
    const clampedProgress = THREE.MathUtils.clamp(scrollProgress, 0, 1);

    // Sample positions along the splines
    const targetPos = posCurve.getPointAt(clampedProgress);
    const targetLookAt = targetCurve.getPointAt(clampedProgress);

    // Apply mouse parallax drift
    const parallaxX = mouseRef.current.x * 0.45;
    const parallaxY = mouseRef.current.y * 0.35;
    targetPos.x += parallaxX;
    targetPos.y += parallaxY;

    // Smooth lerp camera position
    currentPosRef.current.lerp(targetPos, Math.min(1, delta * 4.5));
    camera.position.copy(currentPosRef.current);

    // Smooth lerp lookAt target
    currentTargetRef.current.lerp(targetLookAt, Math.min(1, delta * 5.0));
    camera.lookAt(currentTargetRef.current);

    // Dynamic FOV warp during fast scroll
    const targetFov = 50 + (warpFactor - 1.0) * 12;
    camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, delta * 3.5);
    camera.updateProjectionMatrix();
  });

  return null;
}
