"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

import { getLandDots } from "./world-land";
import { FlagChip, GLOBE_LABEL, GlobeFallback, OFFICES } from "./globe-parts";

const RAD = Math.PI / 180;

/* View limits that keep both offices on the visible side of the globe */
const LON_MIN = 4;
const LON_MAX = 68;
const LAT_MIN = 8;
const LAT_MAX = 42;
const AUTO_SPEED = 4; // degrees of longitude per second

type View = { lon: number; lat: number };

function project(cosLat: number, sinLat: number, lon: number, view: View) {
  const d = lon - view.lon * RAD;
  const cp = Math.cos(view.lat * RAD);
  const sp = Math.sin(view.lat * RAD);
  const cosD = Math.cos(d);
  return {
    x: cosLat * Math.sin(d),
    y: cp * sinLat - sp * cosLat * cosD,
    z: sp * sinLat + cp * cosLat * cosD,
  };
}

function toVector(lat: number, lon: number): [number, number, number] {
  const c = Math.cos(lat * RAD);
  return [c * Math.cos(lon * RAD), c * Math.sin(lon * RAD), Math.sin(lat * RAD)];
}

/* Great-circle points between the two offices, lifted into an arc */
function buildArc(steps = 72) {
  const a = toVector(OFFICES[0].lat, OFFICES[0].lon);
  const b = toVector(OFFICES[1].lat, OFFICES[1].lon);
  const omega = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]);
  const points: { cosLat: number; sinLat: number; lon: number; h: number }[] = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const s1 = Math.sin((1 - t) * omega) / Math.sin(omega);
    const s2 = Math.sin(t * omega) / Math.sin(omega);
    const v = [a[0] * s1 + b[0] * s2, a[1] * s1 + b[1] * s2, a[2] * s1 + b[2] * s2];
    const lat = Math.asin(v[2]);
    points.push({
      cosLat: Math.cos(lat),
      sinLat: Math.sin(lat),
      lon: Math.atan2(v[1], v[0]),
      h: 1 + 0.24 * Math.sin(Math.PI * t),
    });
  }
  return points;
}

/* Canvas 2D support is checked on the client only (no hydration mismatch) */
let canvasSupport: boolean | null = null;
function hasCanvas() {
  if (canvasSupport === null) {
    try {
      canvasSupport = !!document.createElement("canvas").getContext("2d");
    } catch {
      canvasSupport = false;
    }
  }
  return canvasSupport;
}
const noopSubscribe = () => () => {};

export default function OfficeGlobe() {
  const supported = useSyncExternalStore(noopSubscribe, hasCanvas, () => true);
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const flagRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!wrap || !canvas || !ctx) return;

    const land = getLandDots();
    const arc = buildArc();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const view: View = { lon: 36, lat: 26 };
    let dir = 1;
    let size = 0;
    let dpr = 1;
    let visible = true;
    let dragging = false;
    let resumeAt = 0;
    let last = performance.now();
    let frame = 0;
    let needsDraw = true;
    const drag = { x: 0, y: 0 };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = rect.width;
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      needsDraw = true;
    };

    const draw = (time: number) => {
      const animate = !reduceMotion.matches;
      const dark = document.documentElement.classList.contains("dark");
      const s = size;
      const cx = s / 2;
      const cy = s / 2;
      const R = s * 0.4;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, s, s);

      // Halo
      const halo = ctx.createRadialGradient(cx, cy, R * 0.85, cx, cy, R * 1.28);
      halo.addColorStop(0, dark ? "rgba(59,130,246,0.45)" : "rgba(99,102,241,0.30)");
      halo.addColorStop(0.5, dark ? "rgba(124,58,237,0.18)" : "rgba(124,58,237,0.10)");
      halo.addColorStop(1, "rgba(6,182,212,0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.28, 0, Math.PI * 2);
      ctx.fill();

      // Sphere
      const sphere = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
      sphere.addColorStop(0, "#1e3a8a");
      sphere.addColorStop(0.55, "#0f1a5c");
      sphere.addColorStop(1, "#070c2a");
      ctx.fillStyle = sphere;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      // Land dots, brighter towards the front
      const buckets: Path2D[] = [new Path2D(), new Path2D(), new Path2D()];
      const dot = Math.max(0.9, s / 520);
      for (let i = 0; i < land.count; i++) {
        const p = project(land.cosLat[i], land.sinLat[i], land.lon[i], view);
        if (p.z <= 0.02) continue;
        const b = p.z > 0.55 ? 2 : p.z > 0.25 ? 1 : 0;
        const x = cx + R * p.x;
        const y = cy - R * p.y;
        buckets[b].moveTo(x + dot, y);
        buckets[b].arc(x, y, dot, 0, Math.PI * 2);
      }
      ["rgba(125,211,252,0.28)", "rgba(125,211,252,0.55)", "rgba(165,243,252,0.9)"].forEach((c, i) => {
        ctx.fillStyle = c;
        ctx.fill(buckets[i]);
      });

      // Rim light
      const rim = ctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
      rim.addColorStop(0, "rgba(34,211,238,0.75)");
      rim.addColorStop(0.5, "rgba(124,58,237,0.55)");
      rim.addColorStop(1, "rgba(37,99,235,0.75)");
      ctx.strokeStyle = rim;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      // Connection arc
      const pts = arc.map((a) => {
        const p = project(a.cosLat, a.sinLat, a.lon, view);
        return { x: cx + R * a.h * p.x, y: cy - R * a.h * p.y };
      });
      const start = pts[0];
      const end = pts[pts.length - 1];
      const line = ctx.createLinearGradient(start.x, start.y, end.x, end.y);
      line.addColorStop(0, "#22d3ee");
      line.addColorStop(0.5, "#7c3aed");
      line.addColorStop(1, "#a78bfa");

      ctx.lineCap = "round";
      ctx.strokeStyle = line;
      ctx.globalAlpha = 0.35;
      ctx.lineWidth = 4;
      ctx.beginPath();
      pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
      ctx.stroke();

      ctx.globalAlpha = 1;
      ctx.lineWidth = 2;
      ctx.setLineDash([7, 9]);
      ctx.lineDashOffset = animate ? -time * 0.03 : 0;
      ctx.stroke();
      ctx.setLineDash([]);

      // Light particles travelling along the arc
      if (animate) {
        for (let k = 0; k < 3; k++) {
          const t = ((time / 3200 + k / 3) % 1) * (pts.length - 1);
          const i = Math.floor(t);
          const f = t - i;
          const a = pts[i];
          const b = pts[Math.min(i + 1, pts.length - 1)];
          const x = a.x + (b.x - a.x) * f;
          const y = a.y + (b.y - a.y) * f;
          const glow = ctx.createRadialGradient(x, y, 0, x, y, 9);
          glow.addColorStop(0, "rgba(255,255,255,0.95)");
          glow.addColorStop(0.35, "rgba(103,232,249,0.6)");
          glow.addColorStop(1, "rgba(124,58,237,0)");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(x, y, 9, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Office markers with pulse rings + flag chips
      OFFICES.forEach((office, idx) => {
        const p = project(Math.cos(office.lat * RAD), Math.sin(office.lat * RAD), office.lon * RAD, view);
        const x = cx + R * p.x;
        const y = cy - R * p.y;

        if (animate) {
          for (let k = 0; k < 2; k++) {
            const ph = (time / 1800 + k / 2 + idx * 0.25) % 1;
            ctx.strokeStyle = office.color;
            ctx.globalAlpha = (1 - ph) * 0.75;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(x, y, 5 + ph * 16, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }

        const glow = ctx.createRadialGradient(x, y, 0, x, y, 14);
        glow.addColorStop(0, office.color);
        glow.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, y, 14, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = office.color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(x, y, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        const flag = flagRefs.current[idx];
        if (flag) {
          const dx = office.id === "uk" ? -48 : 12;
          flag.style.transform = `translate(${x + dx}px, ${y - 38}px)`;
          flag.style.opacity = "1";
        }
      });
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!visible || document.hidden) return;

      const animate = !reduceMotion.matches;
      if (animate && !dragging && now > resumeAt) {
        // Slow back-and-forth turn that eases near the limits
        const room = dir > 0 ? LON_MAX - view.lon : view.lon - LON_MIN;
        const ease = Math.max(0.12, Math.min(1, room / 14));
        view.lon += dir * AUTO_SPEED * ease * dt;
        if (view.lon >= LON_MAX) dir = -1;
        if (view.lon <= LON_MIN) dir = 1;
        needsDraw = true;
      }

      if (animate || needsDraw) {
        draw(now);
        needsDraw = false;
      }
    };

    /* Drag / touch to turn the globe; auto-rotation pauses meanwhile */
    const onDown = (e: PointerEvent) => {
      dragging = true;
      drag.x = e.clientX;
      drag.y = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      view.lon = Math.min(LON_MAX, Math.max(LON_MIN, view.lon - (e.clientX - drag.x) * 0.3));
      view.lat = Math.min(LAT_MAX, Math.max(LAT_MIN, view.lat + (e.clientY - drag.y) * 0.2));
      drag.x = e.clientX;
      drag.y = e.clientY;
      needsDraw = true;
    };
    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      resumeAt = performance.now() + 2000;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(wrap);
    const mo = new MutationObserver(() => (needsDraw = true));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    const onMotionChange = () => (needsDraw = true);
    reduceMotion.addEventListener("change", onMotionChange);

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);

    resize();
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      reduceMotion.removeEventListener("change", onMotionChange);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
    };
  }, [supported]);

  if (!supported) return <GlobeFallback />;

  return (
    <div ref={wrapRef} className="relative aspect-square w-full select-none" role="img" aria-label={GLOBE_LABEL}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
        aria-hidden="true"
      />
      {OFFICES.map((office, idx) => (
        <div
          key={office.id}
          ref={(el) => {
            flagRefs.current[idx] = el;
          }}
          title={office.name}
          className="pointer-events-none absolute left-0 top-0 opacity-0 transition-opacity duration-500 will-change-transform"
        >
          <FlagChip id={office.id} />
        </div>
      ))}
    </div>
  );
}
