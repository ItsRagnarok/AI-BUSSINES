"use client";

import { useEffect, useRef } from "react";

// Efect de cursor: un halou violet care urmărește mouse-ul cu inerție și o dâră
// de scântei care se sting. Pornește doar pe dispozitive cu mouse și fără
// „prefers-reduced-motion". Bucla rAF se oprește singură când nu mai e nimic de desenat.

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  r: number;
  hue: number;
}

export function CursorFx() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const target = { x: w / 2, y: h / 2 };
    const glow = { x: w / 2, y: h / 2, a: 0 };
    let visible = false;
    let last = { x: 0, y: 0, t: 0 };
    let sparks: Spark[] = [];
    let raf = 0;
    let running = false;
    let burst = 0;

    const emit = (x: number, y: number, n: number, speed: number) => {
      for (let i = 0; i < n; i++) {
        const ang = Math.random() * Math.PI * 2;
        const sp = Math.random() * speed;
        sparks.push({
          x,
          y,
          vx: Math.cos(ang) * sp,
          vy: Math.sin(ang) * sp - 0.2,
          life: 0,
          max: 30 + Math.random() * 30,
          r: 0.8 + Math.random() * 1.8,
          hue: 245 + Math.random() * 40,
        });
      }
      if (sparks.length > 220) sparks = sparks.slice(-220);
    };

    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      glow.x += (target.x - glow.x) * 0.14;
      glow.y += (target.y - glow.y) * 0.14;
      glow.a += ((visible ? 1 : 0) - glow.a) * 0.08;
      burst *= 0.9;

      ctx.globalCompositeOperation = "lighter";
      if (glow.a > 0.01) {
        const R = 170 + burst * 120;
        const g = ctx.createRadialGradient(glow.x, glow.y, 0, glow.x, glow.y, R);
        g.addColorStop(0, `rgba(140,120,255,${0.22 * glow.a + burst * 0.12})`);
        g.addColorStop(0.45, `rgba(100,80,240,${0.06 * glow.a})`);
        g.addColorStop(1, "rgba(80,60,220,0)");
        ctx.fillStyle = g;
        ctx.fillRect(glow.x - R, glow.y - R, R * 2, R * 2);
        // punctul central, mic și luminos
        ctx.fillStyle = `rgba(200,190,255,${0.5 * glow.a})`;
        ctx.beginPath();
        ctx.arc(glow.x, glow.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const s of sparks) {
        s.life++;
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.96;
        s.vy = s.vy * 0.96 + 0.015;
        const k = 1 - s.life / s.max;
        if (k <= 0) continue;
        ctx.fillStyle = `hsla(${s.hue}, 100%, ${70 + 15 * k}%, ${0.75 * k})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * (0.4 + k), 0, Math.PI * 2);
        ctx.fill();
      }
      sparks = sparks.filter((s) => s.life < s.max);
      ctx.globalCompositeOperation = "source-over";

      const settled = Math.abs(target.x - glow.x) < 0.3 && Math.abs(target.y - glow.y) < 0.3;
      const idle = sparks.length === 0 && burst < 0.01 && settled && (visible ? glow.a > 0.99 : glow.a < 0.01);
      if (idle) {
        running = false;
        // ultimul cadru rămâne desenat (haloul static) până la următoarea mișcare
        return;
      }
      raf = requestAnimationFrame(frame);
    };

    const kick = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        glow.x = e.clientX;
        glow.y = e.clientY;
      }
      visible = true;
      const now = performance.now();
      const dist = Math.hypot(e.clientX - last.x, e.clientY - last.y);
      const dt = Math.max(16, now - last.t);
      const speed = dist / dt; // px/ms
      if (dist > 6) {
        emit(e.clientX, e.clientY, Math.min(4, 1 + Math.floor(speed * 2)), 0.6 + speed * 0.8);
        last = { x: e.clientX, y: e.clientY, t: now };
      }
      kick();
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      burst = 1;
      emit(e.clientX, e.clientY, 26, 3.2);
      kick();
    };
    const onLeave = () => {
      visible = false;
      kick();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[60]" />;
}
