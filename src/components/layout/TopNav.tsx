"use client";

import React, { useRef } from "react";
import { Moon, Search, Sun, Volume2, VolumeX } from "lucide-react";
import { useArchive } from "@/context/ArchiveContext";
import { CANDIDATE } from "@/data/portfolio";
import { soundEngine } from "@/lib/sound";

const NAV_ITEMS = [
  { id: "resume", code: "01", zh: "简历", jp: "経歴" },
  { id: "sector-zero", code: "02", zh: "社媒", jp: "SNS" },
  { id: "ship-pm", code: "03", zh: "产品A/B", jp: "調査・A/B" },
  { id: "yeke-bowl", code: "04", zh: "椰壳碗", jp: "椰壳碗" },
  { id: "turpan-ai", code: "05", zh: "史料台", jp: "史料基盤" },
  { id: "profile", code: "06", zh: "联系", jp: "連絡先" },
];

export default function TopNav() {
  const {
    theme,
    toggleTheme,
    lang,
    toggleLang,
    soundEnabled,
    toggleSound,
    setCmdOpen,
    setDrawer,
  } = useArchive();
  const headerRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = headerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--nav-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--nav-glow", "1");
  };

  const handleMouseLeave = () => {
    const el = headerRef.current;
    if (el) el.style.setProperty("--nav-glow", "0");
  };

  const jumpTo = (id: string) => {
    soundEngine.playStampClick();
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = (
      window as unknown as { __lenis?: { scrollTo: (t: HTMLElement) => void } }
    ).__lenis;
    if (lenis) lenis.scrollTo(el);
    else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      ref={headerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="no-print fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-colors duration-300"
      style={{
        backgroundColor: "var(--nav-bg)",
        borderColor: "var(--border)",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: "var(--nav-glow, 0)" as unknown as number,
          background:
            "radial-gradient(280px circle at var(--nav-x, 50%) 50%, var(--glow), transparent 72%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[1px] transition-opacity duration-300"
        style={{
          opacity: "var(--nav-glow, 0)" as unknown as number,
          background:
            "radial-gradient(190px circle at var(--nav-x, 50%) 50%, var(--accent), transparent 75%)",
        }}
      />

      <div className="relative mx-auto flex h-14 max-w-[1440px] items-center justify-between px-4 sm:px-8">
        <button
          onClick={() => jumpTo("hero")}
          className="group flex items-center gap-3 text-left transition-all hover:text-[var(--accent)]"
        >
          <span
            className="grid h-7 w-7 shrink-0 place-items-center border font-serif text-[13px] font-semibold transition-transform duration-300 group-hover:rotate-[-6deg]"
            style={{
              borderColor: "var(--accent)",
              color: "var(--accent)",
              backgroundColor: "var(--accent-soft)",
            }}
          >
            魏
          </span>
          <span className="font-serif text-[15px] font-medium tracking-[0.2em]">
            {lang === "zh" ? CANDIDATE.nameZh : CANDIDATE.nameJp}
          </span>
          <span
            className="hidden h-3 w-px opacity-35 sm:inline-block"
            style={{ backgroundColor: "var(--border-strong)" }}
          />
          <span className="hidden font-mono text-[10.5px] tracking-[0.2em] uppercase opacity-60 transition-opacity group-hover:opacity-100 md:inline">
            PORTFOLIO · TOKYO
          </span>
        </button>

        <nav className="hidden h-full items-center gap-0.5 lg:flex" aria-label="Sections">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => jumpTo(item.id)}
              className="group relative flex h-full items-center gap-1.5 px-3 text-[12.5px] tracking-[0.1em] transition-all duration-200 hover:bg-[var(--surface-hover)]"
              style={{ color: "var(--muted)" }}
            >
              <span className="font-mono text-[10px] opacity-55 transition-all duration-200 group-hover:text-[var(--accent)] group-hover:opacity-100">
                {item.code}
              </span>
              <span className="transition-all duration-200 group-hover:text-[var(--fg)]">
                {lang === "zh" ? item.zh : item.jp}
              </span>
              <span
                className="absolute inset-x-2.5 bottom-0 h-[1.5px] origin-center scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                style={{
                  backgroundColor: "var(--accent)",
                  boxShadow: "0 0 10px var(--accent)",
                }}
              />
            </button>
          ))}
        </nav>

        <div
          className="flex h-full items-center divide-x border-l"
          style={{ borderColor: "var(--border)" }}
        >
          <button
            onClick={() => {
              soundEngine.playStampClick();
              setDrawer({ type: "quickview" });
            }}
            className="flex h-full items-center px-3.5 font-mono text-[11px] tracking-[0.14em] uppercase transition-all hover:bg-[var(--surface-hover)] hover:text-[var(--accent)]"
            style={{ borderColor: "var(--border)" }}
          >
            {lang === "zh" ? "简历卡" : "経歴カード"}
          </button>

          <button
            onClick={() => {
              soundEngine.playStampClick();
              setCmdOpen(true);
            }}
            className="hidden h-full items-center gap-1.5 px-3.5 font-mono text-[11px] tracking-[0.14em] opacity-80 transition-all hover:bg-[var(--surface-hover)] hover:text-[var(--accent)] hover:opacity-100 sm:flex"
            style={{ borderColor: "var(--border)" }}
            aria-label="Command Palette"
          >
            <Search className="h-3.5 w-3.5" />
            <span>⌘K</span>
          </button>

          <button
            onClick={toggleLang}
            className="flex h-full items-center px-3.5 font-mono text-[11px] tracking-[0.14em] transition-all hover:bg-[var(--surface-hover)] hover:text-[var(--accent)]"
            style={{ borderColor: "var(--border)" }}
            aria-label="Language"
          >
            {lang === "zh" ? "日本語" : "中文"}
          </button>

          <button
            onClick={toggleSound}
            className="flex h-full items-center px-3 transition-all hover:bg-[var(--surface-hover)] hover:text-[var(--accent)]"
            style={{
              borderColor: "var(--border)",
              color: soundEnabled ? "var(--accent)" : "var(--muted)",
            }}
            aria-label="Sound"
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
          </button>

          <button
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              toggleTheme({
                x: rect.left + rect.width / 2,
                y: rect.top + rect.height / 2,
              });
            }}
            className="flex h-full items-center px-3 transition-all hover:bg-[var(--surface-hover)]"
            style={{ borderColor: "var(--border)", color: "var(--accent)" }}
            aria-label="Theme"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
