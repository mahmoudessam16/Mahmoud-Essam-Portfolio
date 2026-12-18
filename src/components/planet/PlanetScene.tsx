"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Billboard, Line } from "@react-three/drei";
import type { Group } from "three";

const INK = "#4a6f8a";
const PAPER = "#f6f3ec";

type P3 = [number, number, number];

/** Points on a circle of radius r in the XZ plane (y = height). */
function ring(r: number, y = 0, segments = 96): P3[] {
  return Array.from({ length: segments + 1 }, (_, i) => {
    const a = (i / segments) * Math.PI * 2;
    return [Math.cos(a) * r, y, Math.sin(a) * r];
  });
}

/** Same circle in the XY plane (faces the camera when billboarded). */
const disc = (r: number, segments = 128): P3[] =>
  ring(r, 0, segments).map(([x, , z]) => [x, z, 0]);

function Planet({ animate }: { animate: boolean }) {
  const root = useRef<Group>(null);
  const globe = useRef<Group>(null);
  const moon = useRef<Group>(null);
  const scroll = useRef(0);
  const { viewport, size } = useThree();

  const narrow = size.width < 768;
  const R = Math.min(viewport.width, viewport.height) * (narrow ? 0.22 : 0.17);
  const base = {
    // Hug the right margin, partly off the page edge, clear of the text column.
    x: viewport.width / 2 - R * (narrow ? 0.45 : 0.9),
    y: -viewport.height / 2 + R * (narrow ? 1.1 : 1.5),
  };

  const geo = useMemo(() => {
    const lats = [-60, -30, 0, 30, 60].map((d) => {
      const a = (d * Math.PI) / 180;
      return ring(R * Math.cos(a), R * Math.sin(a), 80);
    });
    const meridians = [0, 30, 60, 90, 120, 150];
    return { lats, meridians, meridian: ring(R, 0, 96), orbit: ring(R * 1.75, 0, 140), moonOrbit: ring(R * 2.35, 0, 140) };
  }, [R]);

  useFrame((state, dt) => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const target = max > 0 ? scrollY / max : 0;
    scroll.current += (target - scroll.current) * Math.min(1, dt * 3);
    const s = scroll.current;

    if (root.current) {
      // Drift up the right margin as the page is read, with a gentle tilt.
      root.current.position.set(base.x - s * R * 0.25, base.y + s * viewport.height * 0.5, 0);
      root.current.rotation.set(0.35 + s * 0.5, 0, -0.38 + s * 0.35);
    }
    if (animate && globe.current) globe.current.rotation.y += dt * 0.06;
    if (animate && moon.current) moon.current.rotation.y = state.clock.elapsedTime * 0.12;
  });

  const ink = { color: INK, transparent: true, depthWrite: false } as const;

  return (
    <group ref={root}>
      {/* Paper-coloured core hides the far side, so only the "front" ink shows. */}
      <mesh renderOrder={0}>
        <sphereGeometry args={[R * 0.995, 48, 32]} />
        <meshBasicMaterial color={PAPER} toneMapped={false} />
      </mesh>

      <group ref={globe}>
        {geo.lats.map((pts, i) => (
          <Line key={`lat${i}`} points={pts} lineWidth={0.8} opacity={i === 2 ? 0.55 : 0.32} {...ink} />
        ))}
        {geo.meridians.map((deg) => (
          <group key={`m${deg}`} rotation={[Math.PI / 2, 0, (deg * Math.PI) / 180]}>
            <Line points={geo.meridian} lineWidth={0.8} opacity={0.28} {...ink} />
          </group>
        ))}
      </group>

      {/* The outline is always a perfect circle, like a compass drawing. */}
      <Billboard>
        <Line points={disc(R)} lineWidth={1.4} opacity={0.75} {...ink} />
        <Line points={disc(R * 1.035)} lineWidth={0.6} opacity={0.25} {...ink} />
      </Billboard>

      <group rotation={[0.12, 0, 0.08]}>
        <Line points={geo.orbit} lineWidth={1} opacity={0.5} {...ink} />
      </group>

      <group rotation={[-0.25, 0, -0.18]}>
        <Line points={geo.moonOrbit} lineWidth={0.7} opacity={0.3} dashed dashSize={R * 0.06} gapSize={R * 0.05} {...ink} />
        <group ref={moon}>
          <group position={[R * 2.35, 0, 0]}>
            <mesh>
              <sphereGeometry args={[R * 0.11, 20, 14]} />
              <meshBasicMaterial color={PAPER} toneMapped={false} />
            </mesh>
            <Billboard>
              <Line points={disc(R * 0.11, 48)} lineWidth={1.1} opacity={0.7} {...ink} />
            </Billboard>
          </group>
        </group>
      </group>
    </group>
  );
}

export default function PlanetScene({ animate, onReady }: { animate: boolean; onReady: () => void }) {
  return (
    <Canvas
      flat
      dpr={[1, 2]}
      frameloop="always"
      camera={{ position: [0, 0, 12], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      onCreated={onReady}
    >
      <Planet animate={animate} />
    </Canvas>
  );
}
