"use client";

import { useEffect } from "react";

// Interfața reacționează la cursor (fără niciun element care urmărește mouse-ul):
//  • .card / .fx   – marginea se luminează în dreptul cursorului, chiar și când
//                    ești doar aproape de card, plus o lumină discretă în interior
//  • [data-tilt]   – cardul se înclină 3D spre cursor
//  • [data-magnet] – butonul e „atras" ușor de cursor
//  • --px / --py   – poziția globală (-1…1), folosită de paralaxa munților
//  • click         – undă de lumină din punctul apăsat
// Dezactivat pe touch și cu „prefers-reduced-motion".

const GLOW = ".card, .fx";
const NEAR = 260; // px în jurul cardului în care marginea începe să lumineze

export function CursorFx() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    root.classList.add("fx-on");

    let x = -9999;
    let y = -9999;
    let raf = 0;
    let tilted: HTMLElement | null = null;
    let magnet: HTMLElement | null = null;

    const update = () => {
      raf = 0;
      root.style.setProperty("--px", ((x / window.innerWidth) * 2 - 1).toFixed(3));
      root.style.setProperty("--py", ((y / window.innerHeight) * 2 - 1).toFixed(3));

      document.querySelectorAll<HTMLElement>(GLOW).forEach((el) => {
        const r = el.getBoundingClientRect();
        const near = x > r.left - NEAR && x < r.right + NEAR && y > r.top - NEAR && y < r.bottom + NEAR;
        if (!near) {
          if (el.dataset.fxNear) {
            delete el.dataset.fxNear;
            el.style.setProperty("--fx-o", "0");
          }
          return;
        }
        el.dataset.fxNear = "1";
        el.style.setProperty("--mx", `${x - r.left}px`);
        el.style.setProperty("--my", `${y - r.top}px`);
        el.style.setProperty("--fx-o", "1");
      });

      const hit = document.elementFromPoint(x, y) as HTMLElement | null;

      const t = hit?.closest<HTMLElement>("[data-tilt]") ?? null;
      if (tilted && tilted !== t) {
        tilted.style.setProperty("--rx", "0deg");
        tilted.style.setProperty("--ry", "0deg");
      }
      tilted = t;
      if (t) {
        const r = t.getBoundingClientRect();
        const nx = (x - r.left) / r.width - 0.5;
        const ny = (y - r.top) / r.height - 0.5;
        const max = Number(t.dataset.tilt) || 7;
        t.style.setProperty("--ry", `${(nx * max * 2).toFixed(2)}deg`);
        t.style.setProperty("--rx", `${(-ny * max * 2).toFixed(2)}deg`);
      }

      const m = hit?.closest<HTMLElement>("[data-magnet]") ?? null;
      if (magnet && magnet !== m) {
        magnet.style.setProperty("--tx", "0px");
        magnet.style.setProperty("--ty", "0px");
      }
      magnet = m;
      if (m) {
        const r = m.getBoundingClientRect();
        m.style.setProperty("--tx", `${((x - r.left - r.width / 2) * 0.3).toFixed(1)}px`);
        m.style.setProperty("--ty", `${((y - r.top - r.height / 2) * 0.3).toFixed(1)}px`);
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      schedule();
    };
    const onLeave = () => {
      x = -9999;
      y = -9999;
      schedule();
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>("button, a");
      if (!target) return;
      const r = target.getBoundingClientRect();
      const size = Math.max(r.width, r.height) * 2;
      const wave = document.createElement("span");
      wave.className = "fx-ripple";
      wave.style.cssText = `left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px;width:${size}px;height:${size}px`;
      if (getComputedStyle(target).position === "static") target.style.position = "relative";
      target.style.overflow = target.style.overflow || "hidden";
      target.appendChild(wave);
      wave.addEventListener("animationend", () => wave.remove());
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true, capture: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("fx-on");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", schedule, { capture: true });
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, []);

  return null;
}
