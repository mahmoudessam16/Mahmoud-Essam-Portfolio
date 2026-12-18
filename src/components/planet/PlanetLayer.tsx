"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// three.js stays out of the first load: the scene is fetched once the
// browser is idle, then fades in under the ruled lines.
const PlanetScene = dynamic(() => import("./PlanetScene"), { ssr: false });

export function PlanetLayer() {
  const [mount, setMount] = useState(false);
  const [ready, setReady] = useState(false);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    const go = () => {
      setAnimate(!matchMedia("(prefers-reduced-motion: reduce)").matches);
      setMount(true);
    };
    if ("requestIdleCallback" in window) {
      const id = requestIdleCallback(go, { timeout: 1500 });
      return () => cancelIdleCallback(id);
    }
    const t = setTimeout(go, 600);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="planet-layer" data-ready={ready || undefined} aria-hidden>
      {mount && <PlanetScene animate={animate} onReady={() => setReady(true)} />}
    </div>
  );
}
