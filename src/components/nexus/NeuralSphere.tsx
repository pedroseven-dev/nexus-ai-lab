import { useEffect, useRef } from "react";

export function NeuralSphere({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 768;
    const N = small ? 160 : 300;
    const pts: [number, number, number][] = [];
    const g = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), t = g * i;
      pts.push([Math.cos(t) * r, y, Math.sin(t) * r]);
    }
    const links: [number, number][] = [];
    const th = small ? 0.3 : 0.24;
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      const a = pts[i]!, b = pts[j]!;
      if (Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < th) links.push([i, j]);
    }
    const orbit = Array.from({ length: small ? 30 : 60 }, (_, i) => ({ a: (i / 60) * Math.PI * 2 * 3.3, r: 1.25 + (i % 7) * 0.06, s: 0.2 + (i % 5) * 0.08 }));
    let w = 0, h = 0, dpr = 1, raf = 0, visible = true;
    let rx = 0.3, ry = 0, tx = 0, ty = 0, last = performance.now();
    const css = getComputedStyle(document.documentElement);
    let c1 = css.getPropertyValue("--primary").trim(), c2 = css.getPropertyValue("--cyan").trim();
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const onMove = (x: number, y: number) => {
      const b = canvas.getBoundingClientRect();
      tx = ((y - b.top) / b.height - 0.5) * 1.2;
      ty = ((x - b.left) / b.width - 0.5) * 2;
    };
    const pm = (e: PointerEvent) => onMove(e.clientX, e.clientY);
    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      if (!reduce) ry += dt * 0.15;
      rx += (0.3 + tx - rx) * 0.05;
      const yaw = ry + ty;
      const R = Math.min(w, h) * 0.36, cx = w / 2, cy = h / 2;
      const cy1 = Math.cos(yaw), sy1 = Math.sin(yaw), cx1 = Math.cos(rx), sx1 = Math.sin(rx);
      const proj = pts.map(([x, y, z]) => {
        const x1 = x * cy1 + z * sy1, z1 = -x * sy1 + z * cy1;
        const y2 = y * cx1 - z1 * sx1, z2 = y * sx1 + z1 * cx1;
        const s = 1 / (1.8 - z2 * 0.6);
        return [cx + x1 * R * s * 1.2, cy + y2 * R * s * 1.2, z2] as const;
      });
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 0.6;
      for (const [i, j] of links) {
        const a = proj[i]!, b = proj[j]!;
        const d = (a[2] + b[2]) / 2;
        ctx.globalAlpha = 0.08 + (d + 1) * 0.16;
        ctx.strokeStyle = d > 0 ? c1 : c2;
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      }
      for (const p of proj) {
        ctx.globalAlpha = 0.35 + (p[2] + 1) * 0.32;
        ctx.fillStyle = p[2] > 0.2 ? c1 : c2;
        ctx.beginPath(); ctx.arc(p[0], p[1], 0.8 + (p[2] + 1) * 1.1, 0, 6.283); ctx.fill();
      }
      for (const o of orbit) {
        if (!reduce) o.a += dt * o.s;
        const x = Math.cos(o.a) * o.r, z = Math.sin(o.a) * o.r;
        ctx.globalAlpha = 0.25 + (z + 1.4) * 0.2;
        ctx.fillStyle = c2;
        ctx.beginPath(); ctx.arc(cx + x * R, cy + z * R * 0.25 + Math.sin(o.a * 2) * 8, 1.2, 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!reduce && visible) raf = requestAnimationFrame(draw);
    };
    resize();
    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
      if (visible && !reduce) { cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(draw); }
    });
    io.observe(canvas);
    const mo = new MutationObserver(() => { const s = getComputedStyle(document.documentElement); c1 = s.getPropertyValue("--primary").trim(); c2 = s.getPropertyValue("--cyan").trim(); if (reduce) draw(performance.now()); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", pm, { passive: true });
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); io.disconnect(); mo.disconnect(); window.removeEventListener("resize", resize); window.removeEventListener("pointermove", pm); };
  }, []);
  return <canvas ref={ref} className={className} aria-label="Esfera neural interativa: mova o mouse ou o dedo para girar" role="img" />;
}
