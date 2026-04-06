import React, { useRef, useEffect } from "react";
 
export default function UserThreeScene({ t }) {
  const canvasRef = useRef(null);
  const rafRef    = useRef(null);
  const mouseRef  = useRef({ x: 0, y: 0 });
 
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
 
    const ctx = canvas.getContext("2d");
 
    // ── palette (matches original Three.js scene) ──────────────────────────
    const COLORS = [
      "#00f5ff", // cyan
      "#3b82f6", // blue
      "#8b5cf6", // purple
      "#00d4e8", // teal
      "#e879f9", // pink
    ];
 
    // ── resize ──────────────────────────────────────────────────────────────
    function resize() {
      canvas.width  = canvas.offsetWidth  * Math.min(window.devicePixelRatio, 2);
      canvas.height = canvas.offsetHeight * Math.min(window.devicePixelRatio, 2);
      ctx.scale(Math.min(window.devicePixelRatio, 2), Math.min(window.devicePixelRatio, 2));
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
 
    // ── stars ────────────────────────────────────────────────────────────────
    const STAR_COUNT = 280;
    const stars = Array.from({ length: STAR_COUNT }, () => ({
      x:  Math.random(),
      y:  Math.random(),
      r:  Math.random() * 0.9 + 0.2,
      a:  Math.random(),
      sp: Math.random() * 0.4 + 0.1,
    }));
 
    // ── horizon rings ────────────────────────────────────────────────────────
    const RING_COUNT = 6;
 
    // ── floating "window" panels ─────────────────────────────────────────────
    const PANELS = [
      { xF: 0.55, yF: 0.18, w: 180, h: 110, color: COLORS[2], rx: -0.08, ry: 0.18, speed: 0.38, phase: 0.0 },
      { xF: 0.72, yF: 0.42, w: 140, h:  90, color: COLORS[0], rx:  0.05, ry:-0.12, speed: 0.52, phase: 1.1 },
      { xF: 0.40, yF: 0.60, w: 160, h: 100, color: COLORS[1], rx: -0.04, ry: 0.08, speed: 0.44, phase: 2.3 },
      { xF: 0.78, yF: 0.65, w: 120, h:  75, color: COLORS[3], rx:  0.07, ry:-0.06, speed: 0.60, phase: 0.7 },
      { xF: 0.50, yF: 0.35, w: 100, h:  65, color: COLORS[4], rx: -0.06, ry: 0.14, speed: 0.35, phase: 1.8 },
    ];
 
    // ── orbs ─────────────────────────────────────────────────────────────────
    const ORBS = COLORS.map((c, i) => ({
      xF:  0.1 + i * 0.2,
      yF:  0.80,
      r:   28 + i * 8,
      color: c,
      phase: i * 1.1,
    }));
 
    // ── mouse ─────────────────────────────────────────────────────────────────
    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = (e.clientX - rect.left) / rect.width  - 0.5;
      mouseRef.current.y = (e.clientY - rect.top)  / rect.height - 0.5;
    };
    canvas.addEventListener("mousemove", onMouseMove);
 
    // ── draw helpers ──────────────────────────────────────────────────────────
    function hexAlpha(hex, a) {
      const r = parseInt(hex.slice(1,3),16);
      const g = parseInt(hex.slice(3,5),16);
      const b = parseInt(hex.slice(5,7),16);
      return `rgba(${r},${g},${b},${a})`;
    }
 
    function drawPanel(px, py, w, h, color, t) {
      ctx.save();
      ctx.translate(px, py);
 
      // slight 3-d tilt via skew
      ctx.transform(1, 0, 0.06, 1, 0, 0);
 
      // glass body
      ctx.beginPath();
      roundRect(ctx, -w/2, -h/2, w, h, 8);
      ctx.fillStyle = hexAlpha(color, 0.055);
      ctx.fill();
 
      // border
      ctx.beginPath();
      roundRect(ctx, -w/2, -h/2, w, h, 8);
      ctx.strokeStyle = hexAlpha(color, 0.55 + Math.sin(t * 1.5) * 0.3);
      ctx.lineWidth   = 0.8;
      ctx.stroke();
 
      // corner accents
      const cs = 14;
      const corners = [[-w/2,-h/2], [w/2,-h/2], [-w/2,h/2], [w/2,h/2]];
      corners.forEach(([cx, cy]) => {
        const sx = cx > 0 ? -1 : 1;
        const sy = cy > 0 ? -1 : 1;
        ctx.beginPath();
        ctx.moveTo(cx + sx * cs, cy);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx, cy + sy * cs);
        ctx.strokeStyle = hexAlpha(color, 0.5);
        ctx.lineWidth   = 1;
        ctx.stroke();
      });
 
      // fake scan-line rows inside panel
      for (let row = 0; row < 4; row++) {
        const ry = -h/2 + 18 + row * 18;
        const rw = (w - 30) * (0.3 + (row % 3) * 0.25);
        ctx.beginPath();
        ctx.rect(-w/2 + 12, ry, rw, 5);
        ctx.fillStyle = hexAlpha(color, 0.12);
        ctx.fill();
      }
 
      ctx.restore();
    }
 
    function roundRect(ctx, x, y, w, h, r) {
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    }
 
    // ── main loop ─────────────────────────────────────────────────────────────
    let startTime = performance.now();
 
    function draw() {
      rafRef.current = requestAnimationFrame(draw);
      const elapsed = (performance.now() - startTime) / 1000;
      const W = canvas.offsetWidth;
      const H = canvas.offsetHeight;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
 
      ctx.clearRect(0, 0, W, H);
 
      // ── background ──
      ctx.fillStyle = "transparent";
      ctx.fillRect(0, 0, W, H);
 
      // ── stars ──
      stars.forEach((s) => {
        const blink = 0.3 + Math.sin(elapsed * s.sp + s.a * 10) * 0.35;
        ctx.beginPath();
        ctx.arc(
          (s.x + mx * 0.015) * W,
          (s.y + my * 0.010) * H,
          s.r, 0, Math.PI * 2
        );
        ctx.fillStyle = `rgba(136,204,255,${blink * s.a})`;
        ctx.fill();
      });
 
      // ── horizon rings ──
      const horizonY = H * 0.82;
      const ringColors = [COLORS[0], COLORS[1], COLORS[2], COLORS[3]];
      for (let i = 0; i < RING_COUNT; i++) {
        const rx = W / 2 + mx * 20;
        const ry = horizonY + my * 10;
        const rA = (80 + i * 60) * (W / 900);
        const rB = rA * 0.28;
        ctx.beginPath();
        ctx.ellipse(rx, ry, rA, rB, 0, 0, Math.PI * 2);
        ctx.strokeStyle = hexAlpha(ringColors[i % ringColors.length], 0.10 - i * 0.012);
        ctx.lineWidth   = 0.8;
        ctx.stroke();
      }
 
      // ── orbs ──
      ORBS.forEach((o, i) => {
        const ox = o.xF * W + mx * 14;
        const oy = o.yF * H + Math.sin(elapsed * 0.8 + o.phase) * 8 + my * 8;
        const pulse = 0.04 + Math.sin(elapsed * 1.1 + o.phase) * 0.025;
 
        const grd = ctx.createRadialGradient(ox, oy, 0, ox, oy, o.r * 2.2);
        grd.addColorStop(0, hexAlpha(o.color, pulse * 2));
        grd.addColorStop(1, hexAlpha(o.color, 0));
        ctx.beginPath();
        ctx.arc(ox, oy, o.r * 2.2, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();
 
        // halo ring
        ctx.beginPath();
        ctx.ellipse(ox, oy, o.r * 1.5, o.r * 0.4, 0, 0, Math.PI * 2);
        ctx.strokeStyle = hexAlpha(o.color, 0.14 + Math.sin(elapsed + i) * 0.06);
        ctx.lineWidth   = 0.7;
        ctx.stroke();
      });
 
      // ── vertical light beams ──
      for (let b = 0; b < 5; b++) {
        const bx   = W * (0.38 + b * 0.14) + mx * 6;
        const bAlpha = 0.018 + Math.sin(elapsed * 0.7 + b * 0.9) * 0.012;
        const grad  = ctx.createLinearGradient(bx, H * 0.2, bx, H * 0.82);
        grad.addColorStop(0, hexAlpha(COLORS[b % COLORS.length], 0));
        grad.addColorStop(0.5, hexAlpha(COLORS[b % COLORS.length], bAlpha));
        grad.addColorStop(1, hexAlpha(COLORS[b % COLORS.length], 0));
        ctx.beginPath();
        ctx.rect(bx - 6, H * 0.2, 12, H * 0.62);
        ctx.fillStyle = grad;
        ctx.fill();
      }
 
      // ── floating panels (right half of screen) ──
      PANELS.forEach((p) => {
        const px = p.xF * W + Math.cos(elapsed * p.speed * 0.6 + p.phase) * 5 + mx * 10;
        const py = p.yF * H + Math.sin(elapsed * p.speed       + p.phase) * 8 + my * 6;
        drawPanel(px, py, p.w, p.h, p.color, elapsed + p.phase);
      });
    }
 
    draw();
 
    return () => {
      cancelAnimationFrame(rafRef.current);
      canvas.removeEventListener("mousemove", onMouseMove);
      ro.disconnect();
    };
  }, []);
 
  return (
    <canvas
      ref={canvasRef}
      style={{
        position:  "fixed",
        inset:     0,
        width:     "100vw",
        height:    "100vh",
        display:   "block",
        pointerEvents: "none",
      }}
    />
  );
}