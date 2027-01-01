"use client";
import { useEffect, useRef } from "react";

type Point = [number, number];
type Trace = { points: Point[]; lengths: number[]; total: number };
type Packet = { trace: number; at: number; speed: number; hostile: boolean; fade: number };

/** Position at a distance along a trace. */
const along = (t: Trace, distance: number): Point => {
  let left = distance;
  for (let i = 0; i < t.lengths.length; i++) {
    if (left <= t.lengths[i]) {
      const [a, b] = [t.points[i], t.points[i + 1]], k = left / t.lengths[i];
      return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
    }
    left -= t.lengths[i];
  }
  return t.points[t.points.length - 1];
};

/**
 * Hero background: network traces converge on the portrait. Blue packets arrive;
 * red ones are stopped on the way, which is what an intrusion detection system does.
 */
export function NetworkCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!, ctx = canvas.getContext("2d")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const still = () => reduced.matches || document.documentElement.dataset.motion === "off";
    let W = 0, H = 0, frame = 0, last = 0, visible = true;
    let traces: Trace[] = [], packets: Packet[] = [], colors = { line: "", accent: "", alert: "" };

    const readColors = () => {
      const css = getComputedStyle(document.documentElement), get = (n: string) => css.getPropertyValue(n).trim();
      colors = { line: get("--line"), accent: get("--accent"), alert: get("--alert") };
    };

    const build = () => {
      const box = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio, 2);
      W = box.width; H = box.height;
      canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const wide = W >= 900, cx = wide ? W / 2 + Math.min(W, 1200) * 0.27 : W / 2, cy = wide ? H * 0.56 : H * 0.8;
      traces = [];
      const add = (points: Point[]) => {
        const lengths = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1]));
        traces.push({ points, lengths, total: lengths.reduce((a, b) => a + b, 0) });
      };
      const n = wide ? 8 : 6;
      for (const side of [-1, 1]) for (let i = 0; i < n; i++) {
        const spread = i - (n - 1) / 2, edge = side < 0 ? -10 : W + 10;
        const y0 = cy + spread * (wide ? H * 0.125 : 46), y1 = cy + spread * 16;
        const near = cx + side * (wide ? 130 : 70);
        // Straight run, 45 degree bend, straight run: how traces are routed on a board.
        const bend = near + side * (24 + Math.abs(spread) * 14), start = bend + side * Math.abs(y0 - y1);
        const inside = side < 0 ? start > edge : start < edge;
        add(inside ? [[edge, y0], [start, y0], [bend, y1], [near, y1]] : [[edge, y0], [near, y1]]);
      }
      packets = Array.from({ length: wide ? 20 : 11 }, (_, i) => spawn(i % traces.length, true));
    };

    const spawn = (trace: number, anywhere = false): Packet => ({
      trace, at: anywhere ? Math.random() * traces[trace].total * 0.6 : 0, speed: 60 + Math.random() * 70, hostile: Math.random() < 0.2, fade: 1,
    });

    const paint = (dt: number) => {
      ctx.clearRect(0, 0, W, H);
      ctx.lineWidth = 1; ctx.strokeStyle = colors.line;
      for (const t of traces) {
        ctx.beginPath(); t.points.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.stroke();
      }
      packets.forEach((p, i) => {
        const t = traces[p.trace], stop = t.total * (p.hostile ? 0.62 : 1);
        p.at = Math.min(p.at + p.speed * dt, stop);
        if (p.at >= stop) p.fade -= dt * (p.hostile ? 0.9 : 3);
        if (p.fade <= 0) { packets[i] = spawn(Math.floor(Math.random() * traces.length)); return; }
        const color = p.hostile ? colors.alert : colors.accent, [x, y] = along(t, p.at);
        ctx.strokeStyle = ctx.fillStyle = color; ctx.lineCap = "round"; ctx.lineWidth = 2;
        for (let s = 0; s < 7; s++) {
          ctx.globalAlpha = p.fade * (1 - s / 7) * 0.7;
          ctx.beginPath(); ctx.moveTo(...along(t, Math.max(0, p.at - s * 7))); ctx.lineTo(...along(t, Math.max(0, p.at - (s + 1) * 7))); ctx.stroke();
        }
        ctx.globalAlpha = p.fade; ctx.beginPath(); ctx.arc(x, y, 2.4, 0, 7); ctx.fill();
        if (p.hostile && p.at >= stop) { ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, 4 + (1 - p.fade) * 16, 0, 7); ctx.stroke(); }
        ctx.globalAlpha = 1;
      });
    };

    const tick = (now: number) => {
      paint(Math.min((now - last) / 1000, 0.05)); last = now;
      frame = requestAnimationFrame(tick);
    };
    const run = () => {
      cancelAnimationFrame(frame);
      if (still()) paint(0);
      else if (visible) { last = performance.now(); frame = requestAnimationFrame(tick); }
    };

    readColors();
    const resize = new ResizeObserver(() => { build(); run(); });
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
    const settings = new MutationObserver(() => { readColors(); run(); });
    resize.observe(canvas); seen.observe(canvas);
    settings.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-motion"] });
    return () => { cancelAnimationFrame(frame); resize.disconnect(); seen.disconnect(); settings.disconnect(); };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="traces absolute inset-0 h-full w-full" />;
}
