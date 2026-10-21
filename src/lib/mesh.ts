import type { ArtifactShape } from "@/data/chronos";

export type Vec = [number, number, number];
export type Tri = [Vec, Vec, Vec];

/** Revolve a profile (radius, height) around Y. */
function lathe(profile: [number, number][], seg = 32): Tri[] {
  const tris: Tri[] = [];
  for (let i = 0; i < profile.length - 1; i++) {
    const [r1, y1] = profile[i]!;
    const [r2, y2] = profile[i + 1]!;
    for (let s = 0; s < seg; s++) {
      const a1 = (s / seg) * Math.PI * 2;
      const a2 = ((s + 1) / seg) * Math.PI * 2;
      const p = (r: number, y: number, a: number): Vec => [r * Math.cos(a), y, r * Math.sin(a)];
      const A = p(r1, y1, a1), B = p(r1, y1, a2), C = p(r2, y2, a2), D = p(r2, y2, a1);
      tris.push([A, C, B], [A, D, C]);
    }
  }
  return tris;
}

function box(w: number, h: number, d: number): Tri[] {
  const x = w / 2, z = d / 2;
  const v: Vec[] = [[-x,0,-z],[x,0,-z],[x,0,z],[-x,0,z],[-x,h,-z],[x,h,-z],[x,h,z],[-x,h,z]];
  const f = [[0,1,2,3],[7,6,5,4],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]];
  return (f as [number,number,number,number][]).flatMap(([a,b,c,d]) => [[v[a]!,v[b]!,v[c]!],[v[a]!,v[c]!,v[d]!]] as Tri[]);
}

export function buildMesh(shape: ArtifactShape): Tri[] {
  switch (shape) {
    case "capsule":
      return lathe([[0,0],[0.5,0],[0.5,1.4],[0.45,1.5],[0.3,1.6],[0.32,1.75],[0,1.75]]);
    case "urn":
      return lathe([[0,0],[0.35,0],[0.3,0.1],[0.55,0.6],[0.6,0.9],[0.4,1.3],[0.3,1.45],[0.38,1.6],[0,1.6]]);
    case "sculpture":
      return lathe([[0,0],[0.5,0],[0.5,0.15],[0.25,0.3],[0.45,0.8],[0.2,1.2],[0.35,1.5],[0.1,1.9],[0,1.95]], 24);
    case "block":
    default:
      return [...box(1.2, 0.2, 0.8), ...box(0.8, 1.6, 0.5).map((t) => t.map(([a,b,c]) => [a, b + 0.2, c]) as Tri)];
  }
}

export function toSTL(name: string, tris: Tri[], scale = 20): string {
  const out = [`solid ${name}`];
  for (const [a, b, c] of tris) {
    const u: Vec = [b[0]-a[0], b[1]-a[1], b[2]-a[2]];
    const v: Vec = [c[0]-a[0], c[1]-a[1], c[2]-a[2]];
    const n: Vec = [u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0]];
    const l = Math.hypot(...n) || 1;
    // STL uses Z-up: swap Y/Z
    const z = (p: Vec) => `${(p[0]*scale).toFixed(4)} ${(-p[2]*scale).toFixed(4)} ${(p[1]*scale).toFixed(4)}`;
    out.push(`facet normal ${(n[0]/l).toFixed(4)} ${(-n[2]/l).toFixed(4)} ${(n[1]/l).toFixed(4)}`,
      "outer loop", `vertex ${z(a)}`, `vertex ${z(b)}`, `vertex ${z(c)}`, "endloop", "endfacet");
  }
  out.push(`endsolid ${name}`);
  return out.join("\n");
}
