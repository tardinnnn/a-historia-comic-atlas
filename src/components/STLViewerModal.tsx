import { useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, X } from "lucide-react";
import type { Era } from "@/data/chronos";
import { buildMesh, toSTL } from "@/lib/mesh";

type Artifact = Era["artifacts"][number];

export function STLViewerModal({ artifact, onClose }: { artifact: Artifact | null; onClose: () => void }) {
  return (
    <AnimatePresence>
      {artifact && (
        <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-scrim/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div onClick={(e) => e.stopPropagation()} initial={{ scale: 0.95 }} animate={{ scale: 1 }}
            className="holo w-full max-w-2xl rounded-md p-6">
            <Viewer artifact={artifact} onClose={onClose} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Viewer({ artifact, onClose }: { artifact: Artifact; onClose: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const rot = useRef({ x: -0.4, y: 0, drag: false, lx: 0, ly: 0 });
  const tris = useMemo(() => buildMesh(artifact.shape), [artifact.shape]);

  useEffect(() => {
    const c = canvas.current!;
    const ctx = c.getContext("2d")!;
    const color = getComputedStyle(c).color;
    let raf = 0;
    const draw = () => {
      const r = rot.current;
      if (!r.drag) r.y += 0.006;
      const { width: w, height: h } = c;
      ctx.clearRect(0, 0, w, h);
      const cy = Math.cos(r.y), sy = Math.sin(r.y), cx = Math.cos(r.x), sx = Math.sin(r.x);
      const proj = (p: [number, number, number]): [number, number] => {
        const x = p[0], y = p[1] - 0.9, z = p[2];
        const x1 = x * cy - z * sy, z1 = x * sy + z * cy;
        const y2 = y * cx - z1 * sx, z2 = y * sx + z1 * cx;
        const s = 520 / (z2 + 4);
        return [w / 2 + x1 * s, h / 2 - y2 * s];
      };
      ctx.strokeStyle = color;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      for (const t of tris) {
        const [a, b, cc] = t.map(proj) as [[number, number], [number, number], [number, number]];
        ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(cc[0], cc[1]); ctx.closePath();
      }
      ctx.stroke();
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [tris]);

  const exportStl = () => {
    const blob = new Blob([toSTL(artifact.id, tris)], { type: "model/stl" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${artifact.id}.stl`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <>
      <div className="flex items-start justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-era">Laboratório 3D</p>
          <h2 className="font-display text-3xl">{artifact.name}</h2>
          <p className="text-sm text-muted-foreground">{artifact.note}</p>
        </div>
        <button onClick={onClose} aria-label="Fechar" className="text-muted-foreground hover:text-foreground"><X /></button>
      </div>
      <canvas ref={canvas} width={600} height={360}
        className="mt-4 w-full cursor-grab rounded-sm border border-border bg-scrim/60 text-era active:cursor-grabbing"
        onPointerDown={(e) => { rot.current.drag = true; rot.current.lx = e.clientX; rot.current.ly = e.clientY; }}
        onPointerUp={() => (rot.current.drag = false)}
        onPointerLeave={() => (rot.current.drag = false)}
        onPointerMove={(e) => {
          const r = rot.current; if (!r.drag) return;
          r.y += (e.clientX - r.lx) * 0.01; r.x += (e.clientY - r.ly) * 0.01; r.lx = e.clientX; r.ly = e.clientY;
        }} />
      <div className="mt-4 flex items-center justify-between">
        <p className="font-mono text-[11px] text-muted-foreground">{tris.length} triângulos · arraste para girar · ~40 mm de altura</p>
        <button onClick={exportStl} className="inline-flex items-center gap-2 rounded-sm bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90">
          <Download className="h-4 w-4" /> Exportar arquivo em STL
        </button>
      </div>
    </>
  );
}
