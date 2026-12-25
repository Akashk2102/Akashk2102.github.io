"use client";

import { useEffect, useRef } from "react";

interface DitherCanvasProps {
  variant?: "cluster" | "ridges";
  cellSize?: number;
  interactive?: boolean;
  className?: string;
}

// 4x4 Bayer ordered dithering thresholds normalized to [0..1)
const BAYER_4X4 = [
  0 / 16, 8 / 16, 2 / 16, 10 / 16,
  12 / 16, 4 / 16, 14 / 16, 6 / 16,
  3 / 16, 11 / 16, 1 / 16, 9 / 16,
  15 / 16, 7 / 16, 13 / 16, 5 / 16,
];

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

const CUBE_VERTS: Vec3[] = [
  { x: -1, y: -1, z: -1 },
  { x: 1, y: -1, z: -1 },
  { x: 1, y: 1, z: -1 },
  { x: -1, y: 1, z: -1 },
  { x: -1, y: -1, z: 1 },
  { x: 1, y: -1, z: 1 },
  { x: 1, y: 1, z: 1 },
  { x: -1, y: 1, z: 1 },
];

const INNER_OCTA_VERTS: Vec3[] = [
  { x: 1.55, y: 0, z: 0 },
  { x: -1.55, y: 0, z: 0 },
  { x: 0, y: 1.55, z: 0 },
  { x: 0, y: -1.55, z: 0 },
  { x: 0, y: 0, z: 1.55 },
  { x: 0, y: 0, z: -1.55 },
];

const CUBE_EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 0],
  [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
];

const OCTA_EDGES: [number, number][] = [
  [0, 2], [0, 3], [0, 4], [0, 5],
  [1, 2], [1, 3], [1, 4], [1, 5],
  [2, 4], [4, 3], [3, 5], [5, 2],
];

function rotatePoint(p: Vec3, yaw: number, pitch: number): Vec3 {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);

  // Rotate around Y (yaw)
  const x1 = p.x * cy - p.z * sy;
  const z1 = p.x * sy + p.z * cy;
  const y1 = p.y;

  // Rotate around X (pitch)
  const y2 = y1 * cp - z1 * sp;
  const z2 = y1 * sp + z1 * cp;

  return { x: x1, y: y2, z: z2 };
}

function pointToSegmentDist(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number
): number {
  const dx = bx - ax;
  const dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-5) return Math.hypot(px - ax, py - ay);
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lenSq));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

export function DitherCanvas({
  variant = "cluster",
  cellSize = 5,
  interactive = true,
  className = "",
}: DitherCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let animId = 0;
    let isVisible = true;

    const pointer = { x: 0, y: 0, active: false, pulse: 0 };
    let yaw = 0.55;
    let pitch = 0.38;
    let targetYaw = 0.55;
    let targetPitch = 0.38;
    let time = 1.4;

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(120, Math.floor(rect.width));
      height = Math.max(120, Math.floor(rect.height));
      cols = Math.max(16, Math.floor(width / cellSize));
      rows = Math.max(16, Math.floor(height / cellSize));
      canvas.width = width;
      canvas.height = height;
    };

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(container);

    const onPointerMove = (e: PointerEvent) => {
      if (!interactive) return;
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
      pointer.x = Math.max(-1, Math.min(1, nx));
      pointer.y = Math.max(-1, Math.min(1, ny));
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onClick = () => {
      if (!interactive) return;
      pointer.pulse = 1;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave);
    container.addEventListener("click", onClick);

    const readAccent = () => {
      const styles = getComputedStyle(document.documentElement);
      return styles.getPropertyValue("--accent").trim() || "#3dff8f";
    };

    const renderFrame = () => {
      const accent = readAccent();
      ctx.clearRect(0, 0, width, height);

      if (variant === "cluster") {
        const scale = Math.min(cols, rows) * 0.27;
        const cx = cols * 0.5;
        const cy = rows * 0.5;
        const expand = 1 + pointer.pulse * 0.18;

        const projectedCube = CUBE_VERTS.map((v) => {
          const r = rotatePoint(
            { x: v.x * expand, y: v.y * expand, z: v.z * expand },
            yaw,
            pitch
          );
          const persp = 4.2 / (4.2 - r.z);
          return {
            sx: cx + r.x * scale * persp,
            sy: cy + r.y * scale * persp,
            z: r.z,
          };
        });

        const projectedOcta = INNER_OCTA_VERTS.map((v) => {
          const r = rotatePoint(v, -yaw * 1.15, pitch * 0.9);
          const persp = 4.2 / (4.2 - r.z);
          return {
            sx: cx + r.x * (scale * 0.85) * persp,
            sy: cy + r.y * (scale * 0.85) * persp,
            z: r.z,
          };
        });

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const x = c + 0.5;
            const y = r + 0.5;

            let intensity = 0;
            let isAccent = false;

            // Background orbital sphere falloff
            const distCenter = Math.hypot((x - cx) / scale, (y - cy) / scale);
            const ringDist = Math.abs(distCenter - 1.95);
            if (ringDist < 0.18) {
              const angle = Math.atan2(y - cy, x - cx);
              const wave = 0.5 + 0.5 * Math.sin(angle * 8 + time * 1.8);
              intensity = Math.max(intensity, (1 - ringDist / 0.18) * 0.55 * wave);
            }

            // Core cube edges
            for (const [i, j] of CUBE_EDGES) {
              const a = projectedCube[i];
              const b = projectedCube[j];
              const d = pointToSegmentDist(x, y, a.sx, a.sy, b.sx, b.sy);
              if (d < 2.2) {
                const depthBoost = 0.65 + ((a.z + b.z) * 0.5 + 1.5) * 0.16;
                const val = (1 - d / 2.2) * depthBoost;
                if (val > intensity) {
                  intensity = val;
                  isAccent = d < 0.9 || (a.z + b.z > 0.4);
                }
              }
            }

            // Inner distributed octahedron mesh
            for (const [i, j] of OCTA_EDGES) {
              const a = projectedOcta[i];
              const b = projectedOcta[j];
              const d = pointToSegmentDist(x, y, a.sx, a.sy, b.sx, b.sy);
              if (d < 1.55) {
                const val = (1 - d / 1.55) * 0.62;
                if (val > intensity) {
                  intensity = val;
                }
              }
            }

            // Bright nodes at cube vertices
            for (const v of projectedCube) {
              const d = Math.hypot(x - v.sx, y - v.sy);
              if (d < 2.4) {
                const val = (1 - d / 2.4) * 1.05;
                if (val > intensity) {
                  intensity = val;
                  isAccent = true;
                }
              }
            }

            const threshold = BAYER_4X4[((r & 3) << 2) | (c & 3)];
            if (intensity > threshold + 0.04) {
              ctx.fillStyle = isAccent ? accent : "#f2f2ee";
              ctx.globalAlpha = isAccent ? 0.92 : 0.72;
              ctx.fillRect(c * cellSize, r * cellSize, cellSize - 1, cellSize - 1);
            }
          }
        }
        ctx.globalAlpha = 1;
      } else {
        // Ridges horizon topographic dither
        for (let r = 0; r < rows; r++) {
          const ny = r / Math.max(1, rows - 1);
          for (let c = 0; c < cols; c++) {
            const nx = c / Math.max(1, cols - 1);
            const ridgeY =
              0.52 +
              0.16 * Math.sin(nx * 5.2 + time * 0.7) +
              0.08 * Math.cos(nx * 11.4 - time * 1.1);
            const dist = ny - ridgeY;
            let intensity = 0;
            if (dist >= 0 && dist < 0.45) {
              intensity = Math.max(0, 0.78 - dist * 1.7);
            }
            const threshold = BAYER_4X4[((r & 3) << 2) | (c & 3)];
            if (intensity > threshold + 0.06) {
              ctx.fillStyle = dist < 0.05 ? accent : "#f2f2ee";
              ctx.globalAlpha = dist < 0.05 ? 0.7 : 0.25;
              ctx.fillRect(c * cellSize, r * cellSize, cellSize - 1, cellSize - 1);
            }
          }
        }
        ctx.globalAlpha = 1;
      }
    };

    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (isVisible) {
        if (!reducedMotion) {
          time += dt;
          if (pointer.active) {
            targetYaw = 0.55 + pointer.x * 0.9;
            targetPitch = 0.35 + pointer.y * 0.55;
          } else {
            targetYaw = 0.55 + Math.sin(time * 0.45) * 0.55;
            targetPitch = 0.35 + Math.cos(time * 0.35) * 0.22;
          }
          yaw += (targetYaw - yaw) * Math.min(1, dt * 4.5);
          pitch += (targetPitch - pitch) * Math.min(1, dt * 4.5);
          pointer.pulse *= Math.exp(-dt * 4);
        }
        renderFrame();
      }

      if (!reducedMotion) {
        animId = requestAnimationFrame(tick);
      }
    };

    renderFrame();
    if (!reducedMotion) {
      animId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      container.removeEventListener("click", onClick);
    };
  }, [variant, cellSize, interactive]);

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full select-none ${className}`}
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        className="block h-full w-full"
        title={interactive ? "Interactive Bayer-dithered system topology" : undefined}
      />
    </div>
  );
}
