import { useEffect, useMemo } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import type { SceneFx } from "@/data/chronos";

export type Scene = { id: string; bg: string; fx: SceneFx };

// Deterministic pseudo-random so SSR and client match.
const rnd = (i: number, s: number) => {
  const x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

export function ScenarioBackground({ scene }: { scene: Scene }) {
  const { smoke, fog, dust } = scene.fx;
  const smokes = useMemo(() => Array.from({ length: smoke }, (_, i) => ({
    left: `${rnd(i, 1) * 100}%`, size: `${180 + rnd(i, 2) * 260}px`,
    dur: `${18 + rnd(i, 3) * 20}s`, delay: `-${rnd(i, 4) * 30}s`, dx: `${(rnd(i, 5) - 0.3) * 16}vw`,
  })), [smoke]);
  const dusts = useMemo(() => Array.from({ length: dust }, (_, i) => ({
    left: `${rnd(i, 6) * 100}%`, dur: `${12 + rnd(i, 7) * 18}s`, delay: `-${rnd(i, 8) * 30}s`,
    dx: `${(rnd(i, 9) - 0.5) * 12}vw`, o: 0.3 + rnd(i, 10) * 0.6,
  })), [dust]);

  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 40, damping: 20 }), sy = useSpring(my, { stiffness: 40, damping: 20 });
  useEffect(() => {
    const f = (e: PointerEvent) => { mx.set((e.clientX / window.innerWidth - 0.5) * -30); my.set((e.clientY / window.innerHeight - 0.5) * -20); };
    window.addEventListener("pointermove", f);
    return () => window.removeEventListener("pointermove", f);
  }, [mx, my]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-scrim">
      <AnimatePresence mode="sync">
        <motion.div key={scene.id} className="absolute -inset-8" style={{ x: sx, y: sy }}
          initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.4 }}>
          <img src={scene.bg} alt="" width={1920} height={1088} className="fx-pan absolute inset-0 h-full w-full object-cover" />
        </motion.div>
      </AnimatePresence>
      {/* Pontilhado de meio-tom clássico de HQ sobre a ilustração */}
      <div className="halftone absolute inset-0 opacity-25 mix-blend-overlay" />
      {fog && <div className="fx-fog" />}
      {smokes.map((s, i) => (
        <span key={`s${scene.id}${i}`} className="fx-smoke" style={{
          left: s.left, bottom: "-10%", width: s.size, height: s.size, animationDuration: s.dur, animationDelay: s.delay,
          ["--smoke-dx" as string]: s.dx,
        }} />
      ))}
      {dusts.map((d, i) => (
        <span key={`d${scene.id}${i}`} className="fx-dust" style={{
          left: d.left, opacity: d.o, animationDuration: d.dur, animationDelay: d.delay, ["--dust-dx" as string]: d.dx,
        }} />
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-scrim/70 via-transparent to-scrim/90" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,var(--scrim)_100%)]" />
    </div>
  );
}
