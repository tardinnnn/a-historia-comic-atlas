import { useEffect, useRef, type ReactNode } from "react";

/** Partículas douradas com física própria e oscilação senoidal, reagindo ao rolar. */
export function DriftParticles() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const color = getComputedStyle(document.documentElement).getPropertyValue("--primary") || "gold";
    let w = 0, h = 0, raf = 0;
    const resize = () => { w = c.width = innerWidth; h = c.height = innerHeight; };
    resize();
    addEventListener("resize", resize);
    const ps = Array.from({ length: 70 }, () => ({
      x: Math.random(), y: Math.random(), z: 0.2 + Math.random() * 0.8,
      ph: Math.random() * Math.PI * 2, sp: 0.3 + Math.random(),
    }));
    const tick = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      const sy = scrollY;
      for (const p of ps) {
        const x = p.x * w + Math.sin(t / 1000 * p.sp + p.ph) * 30 * p.z;
        const y = (((p.y * h - sy * p.z * 0.3 + Math.cos(t / 1400 * p.sp + p.ph) * 20) % h) + h) % h;
        ctx.globalAlpha = 0.15 + p.z * 0.45;
        ctx.beginPath(); ctx.arc(x, y, p.z * 2.2, 0, Math.PI * 2); ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[1]" />;
}

/** Inclinação 3D que segue o cursor, suavizada por interpolação linear (lerp). */
export function Tilt({ children, className = "", max = 6 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = ((e.clientY - r.top) / r.height - 0.5) * -max;
      ty = ((e.clientX - r.left) / r.width - 0.5) * max;
    };
    const leave = () => { tx = 0; ty = 0; };
    const loop = () => {
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      el.style.transform = `perspective(1000px) rotateX(${cx}deg) rotateY(${cy}deg)`;
      raf = requestAnimationFrame(loop);
    };
    el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
  }, [max]);
  return <div ref={ref} className={className} style={{ transformStyle: "preserve-3d", willChange: "transform" }}>{children}</div>;
}

/** Camada com velocidade própria ao rolar e leve rotação 3D conforme entra na tela. */
export function ParallaxLayer({ children, speed = 0.15, className = "" }: { children: ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    let raf = 0;
    const loop = () => {
      const r = el.parentElement!.getBoundingClientRect();
      const off = (r.top + r.height / 2 - innerHeight / 2);
      el.style.transform = `translate3d(0, ${off * -speed}px, 0) rotateX(${Math.max(-8, Math.min(8, off / 120))}deg)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [speed]);
  return <div ref={ref} className={className} style={{ willChange: "transform" }}>{children}</div>;
}
