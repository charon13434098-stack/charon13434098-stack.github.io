"use client";

import React, { useEffect, useRef, useState } from "react";
import { useArchive } from "@/context/ArchiveContext";

interface ClickPulse {
  id: number;
  x: number;
  y: number;
}

export default function CustomCursor() {
  const { cursor } = useArchive();
  const sparkRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);
  const reticleRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [overInteractive, setOverInteractive] = useState(false);
  const [pulses, setPulses] = useState<ClickPulse[]>([]);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isFine = window.matchMedia("(pointer: fine)").matches;
    setEnabled(isFine);
    if (!isFine) return;

    let mouseX = -200;
    let mouseY = -200;
    let ringX = -200;
    let ringY = -200;
    let auraX = -200;
    let auraY = -200;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      if (sparkRef.current) {
        sparkRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest("button, a, article, input, textarea, [role='button'], [data-interactive]")
      );
      setOverInteractive(interactive);
    };

    const onDown = (e: MouseEvent) => {
      setPressed(true);
      const id = Date.now() + Math.random();
      setPulses((prev) => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setPulses((prev) => prev.filter((p) => p.id !== id));
      }, 550);
    };

    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);

    const loop = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      auraX += (mouseX - auraX) * 0.1;
      auraY += (mouseY - auraY) * 0.1;

      if (reticleRef.current) {
        reticleRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      if (auraRef.current) {
        auraRef.current.style.transform = `translate3d(${auraX}px, ${auraY}px, 0)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  const active = cursor.active || overInteractive;
  const scale = pressed ? 0.78 : active ? 1.48 : 1;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[90] transition-opacity duration-200"
      style={{ opacity: visible ? 1 : 0 }}
      aria-hidden="true"
    >
      {/* 1. Soft Ambient Light-Bloom Spotlight Aura that illuminates UI edges as you glide */}
      <div
        ref={auraRef}
        className="fixed left-0 top-0 -ml-[85px] -mt-[85px] h-[170px] w-[170px] rounded-full transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle, var(--glow) 0%, transparent 68%)`,
          opacity: active ? 1 : 0.45,
        }}
      />

      {/* 2. Click Expanding Optical Ripple Rings */}
      {pulses.map((p) => (
        <div
          key={p.id}
          className="fixed h-9 w-9 rounded-full border"
          style={{
            left: p.x,
            top: p.y,
            borderColor: "var(--accent)",
            animation: "cursorRipple 0.52s cubic-bezier(0.22, 1, 0.36, 1) forwards",
          }}
        />
      ))}

      {/* 3. Crisp Diamond Spark Center Point */}
      <div
        ref={sparkRef}
        className="fixed left-0 top-0 -ml-[3px] -mt-[3px] h-[6px] w-[6px] rotate-45 transition-transform duration-150"
        style={{
          backgroundColor: "var(--accent)",
          boxShadow: active ? "0 0 10px var(--accent)" : "none",
          transform: active ? "scale(1.2)" : "scale(0.85)",
        }}
      />

      {/* 4. Dual Counter-Rotating Horological Astrolabe Reticle */}
      <div
        ref={reticleRef}
        className="fixed left-0 top-0 flex items-center"
        style={{ marginLeft: "-21px", marginTop: "-21px" }}
      >
        <svg
          width="42"
          height="42"
          viewBox="0 0 42 42"
          className="transition-transform duration-300 ease-out"
          style={{
            transform: `scale(${scale})`,
            filter: active ? "drop-shadow(0 0 6px var(--glow))" : "none",
          }}
        >
          {/* Outer segmented orbital ring (slowly spins continuously!) */}
          <g
            style={{
              transformOrigin: "21px 21px",
              animation: "spinSlow 14s linear infinite",
            }}
          >
            <circle
              cx="21"
              cy="21"
              r="16.5"
              fill="none"
              stroke="var(--accent)"
              strokeWidth={active ? "1.1" : "0.75"}
              strokeOpacity={active ? "0.95" : "0.48"}
              strokeDasharray={active ? "20 6 4 6" : "16 8"}
            />
          </g>

          {/* Inner rotating cardinal reticle */}
          <g
            className="transition-transform duration-300"
            style={{
              transformOrigin: "21px 21px",
              transform: `rotate(${active ? 45 : 0}deg)`,
            }}
          >
            <circle
              cx="21"
              cy="21"
              r="10.5"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="0.6"
              strokeOpacity={active ? "0.7" : "0.22"}
            />
            <line x1="21" y1="1.5" x2="21" y2="6.5" stroke="var(--accent)" strokeWidth="1" strokeOpacity={active ? "1" : "0.65"} />
            <line x1="21" y1="35.5" x2="21" y2="40.5" stroke="var(--accent)" strokeWidth="1" strokeOpacity={active ? "1" : "0.65"} />
            <line x1="1.5" y1="21" x2="6.5" y2="21" stroke="var(--accent)" strokeWidth="1" strokeOpacity={active ? "1" : "0.65"} />
            <line x1="35.5" y1="21" x2="40.5" y2="21" stroke="var(--accent)" strokeWidth="1" strokeOpacity={active ? "1" : "0.65"} />
          </g>
        </svg>

        {cursor.active && (
          <span
            className="ml-2.5 whitespace-nowrap font-mono text-[10px] tracking-[0.26em] uppercase"
            style={{
              color: "var(--accent)",
              textShadow: "0 0 12px var(--bg)",
            }}
          >
            {cursor.label}
          </span>
        )}
      </div>
    </div>
  );
}
