"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowDownRight, ArrowLeft, ArrowUpRight } from "lucide-react";
import { useArchive } from "@/context/ArchiveContext";
import {
  CANDIDATE,
  RESUME_EXPERIENCES,
  SECTOR_ZERO,
  SHIP_CASE,
  YEKE_BOWL,
} from "@/data/portfolio";
import { useInView } from "@/hooks/useInView";
import {
  ASTROLABE_ANCHORS,
  type ProjectedAnchor,
} from "@/components/three/ChronoAstrolabeScene";
import { soundEngine } from "@/lib/sound";

const ChronoAstrolabeScene = dynamic(
  () => import("@/components/three/ChronoAstrolabeScene"),
  { ssr: false }
);

const SECTOR_META: Record<
  string,
  { roman: string; subZh: string; subJp: string }
> = {
  resume: {
    roman: "I",
    subZh: "两段日本实习、两个个人项目与硕士 GPA 3.9/4.0（前 5%）",
    subJp: "日本でのインターン2社、個人プロジェクト、中央大学大学院 GPA 3.9（上位5%）",
  },
  "sector-zero": {
    roman: "II",
    subZh: "UNDONE Lab · @sectorzero_club（5.2K 粉）· 3,067 赞 / 1,238 评论",
    subJp: "UNDONE Lab · @sectorzero_club（5.2K）· 3,067いいね / 1,238コメント",
  },
  "ship-pm": {
    roman: "III",
    subZh: "Ship「レスミー」· 24 位日本士业访谈 · SQL 漏斗 · A/B 测试 +4.6pp",
    subJp: "Ship「レスミー」· 士業24名調査 · SQL離脱特定 · A/Bテスト +4.6pt",
  },
  "yeke-bowl": {
    roman: "IV",
    subZh: "椰壳碗（charon134340.uk）· 单日峰值 1,100+ · 200+ 社群 · 100+ 评价",
    subJp: "椰壳碗（charon134340.uk）· 1日1,100PV超 · 200名超 · 100件超",
  },
  profile: {
    roman: "V",
    subZh: "12 款工具、教育背景与东京 / 中国直接联系方式",
    subJp: "12ツール・学歴・直接のご連絡先",
  },
};

export default function HeroSection() {
  const {
    theme,
    lang,
    setDrawer,
    setCursorHint,
    clearCursorHint,
    copyEmail,
  } = useArchive();
  const wrapperRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0);
  const backdropTitleRef = useRef<HTMLDivElement>(null);
  const backdropParallaxRef = useRef<HTMLDivElement>(null);
  const chromeOverlayRef = useRef<HTMLDivElement>(null);
  const anchorDomRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [anchorSides, setAnchorSides] = useState<
    Record<string, "left" | "right">
  >({
    resume: "left",
    "sector-zero": "right",
    "ship-pm": "right",
    "yeke-bowl": "right",
    profile: "left",
  });
  const sidesRef = useRef(anchorSides);
  const { ref: canvasBoxRef, inView } = useInView<HTMLDivElement>("240px");

  const [hoveredAnchorId, setHoveredAnchorId] = useState<string | null>(null);
  const [focusedAnchorId, setFocusedAnchorId] = useState<string | null>(null);
  const [clockText, setClockText] = useState("—:—:—");

  useEffect(() => {
    const update = () => {
      setClockText(
        new Date().toLocaleTimeString("en-GB", {
          timeZone: "Asia/Tokyo",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && focusedAnchorId) {
        setFocusedAnchorId(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [focusedAnchorId]);

  useEffect(() => {
    const onScroll = () => {
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / scrollable));
      scrollProgressRef.current = p;

      if (p > 0.14 && focusedAnchorId) {
        setFocusedAnchorId(null);
      }

      const chromeOpacity = focusedAnchorId ? 0 : Math.max(0, 1 - p * 1.9);
      if (chromeOverlayRef.current) {
        chromeOverlayRef.current.style.opacity = String(chromeOpacity);
      }
      if (backdropTitleRef.current) {
        const wallOpacity = focusedAnchorId ? 0 : Math.max(0, 1 - p * 2.1);
        backdropTitleRef.current.style.opacity = String(wallOpacity);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [focusedAnchorId]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = backdropParallaxRef.current;
      if (!el) return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      el.style.transform = `translate3d(${(-nx * 24).toFixed(1)}px, ${(-ny * 14).toFixed(1)}px, 0)`;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const scrollToSection = useCallback((id: string) => {
    soundEngine.playBrassChime();
    setFocusedAnchorId(null);
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = (
      window as unknown as { __lenis?: { scrollTo: (t: HTMLElement) => void } }
    ).__lenis;
    if (lenis) lenis.scrollTo(el);
    else el.scrollIntoView({ behavior: "smooth" });
  }, []);

  const handleSelectAnchor = useCallback((id: string) => {
    soundEngine.playBrassChime();
    setFocusedAnchorId((prev) => (prev === id ? null : id));
  }, []);

  const handleProjectAnchors = useCallback((positions: ProjectedAnchor[]) => {
    let sideChanged = false;
    const nextSides = { ...sidesRef.current };

    for (const pos of positions) {
      const el = anchorDomRefs.current[pos.id];
      if (!el) continue;
      el.style.left = `${pos.x.toFixed(2)}%`;
      el.style.top = `${pos.y.toFixed(2)}%`;
      el.style.opacity = String(pos.opacity);
      el.style.pointerEvents = pos.opacity > 0.35 ? "auto" : "none";

      if (nextSides[pos.id] !== pos.side) {
        nextSides[pos.id] = pos.side;
        sideChanged = true;
      }
    }
    if (sideChanged) {
      sidesRef.current = nextSides;
      setAnchorSides(nextSides);
    }
  }, []);

  const focusedAnchor = useMemo(
    () => ASTROLABE_ANCHORS.find((a) => a.id === focusedAnchorId) ?? null,
    [focusedAnchorId]
  );

  const sectorPreview = useMemo(() => {
    if (!focusedAnchor) return [];
    switch (focusedAnchor.id) {
      case "resume":
        return RESUME_EXPERIENCES.map((c, i) => ({
          index: `0${i + 1}`,
          meta: c.period,
          title: c.org,
          onClick: () => scrollToSection(c.anchorId),
        }));
      case "sector-zero":
        return SECTOR_ZERO.posts.map((p, i) => ({
          index: `0${i + 1}`,
          meta: p.metricPrimary[lang],
          title: p.title[lang],
          onClick: () => setDrawer({ type: "post", item: p }),
        }));
      case "ship-pm":
        return SHIP_CASE.pillars.map((p) => ({
          index: p.code,
          meta: p.metric,
          title: p.title[lang],
          onClick: () => scrollToSection("ship-pm"),
        }));
      case "yeke-bowl":
        return YEKE_BOWL.stats.map((s, i) => ({
          index: `0${i + 1}`,
          meta: s.value,
          title: s.label[lang],
          onClick: () => scrollToSection("yeke-bowl"),
        }));
      case "profile":
      default:
        return [
          {
            index: "01",
            meta: "GPA 3.9",
            title: CANDIDATE.school[lang],
            onClick: () => scrollToSection("resume"),
          },
          {
            index: "02",
            meta: "12 TOOLS",
            title: lang === "zh" ? "常用工具协同" : "実務ツール",
            onClick: () => scrollToSection("workflow"),
          },
          {
            index: "03",
            meta: "COPY",
            title: CANDIDATE.email,
            onClick: () => copyEmail(),
          },
        ];
    }
  }, [focusedAnchor, lang, setDrawer, scrollToSection, copyEmail]);

  const panelIsRight = focusedAnchor?.stage.panelSide === "right";
  const isDark = theme === "dark";

  return (
    <section id="hero" ref={wrapperRef} className="relative h-[165vh] w-full">
      <div
        ref={canvasBoxRef}
        className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden"
      >
        {/* === LAYER 0 (z-0): ARCHITECTURAL WALL TYPOGRAPHY BEHIND 3D SPHERE === */}
        <div
          ref={backdropTitleRef}
          className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden select-none transition-opacity duration-500"
          style={{ opacity: focusedAnchor ? 0 : 1 }}
        >
          <div
            className="absolute inset-0"
            style={{
              background: isDark
                ? "radial-gradient(circle at 50% 50%, rgba(220,200,164,0.075) 0%, rgba(12,14,19,0.25) 38%, transparent 72%)"
                : "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.62) 0%, rgba(245,243,238,0.18) 42%, transparent 74%)",
            }}
          />

          <div
            ref={backdropParallaxRef}
            className="relative flex w-full max-w-[1440px] flex-col items-center justify-center px-6 text-center transition-transform duration-300 ease-out will-change-transform"
          >
            <span
              className="mb-4 font-mono text-[10px] tracking-[0.58em] uppercase sm:text-[11px]"
              style={{
                color: isDark
                  ? "rgba(220,200,164,0.34)"
                  : "rgba(17,18,20,0.32)",
              }}
            >
              WEI XINYI · TOKYO
            </span>

            <h1
              className="whitespace-nowrap pl-[0.26em] font-serif font-medium leading-none tracking-[0.26em]"
              style={{
                fontSize: "clamp(58px, 12.2vw, 184px)",
                backgroundImage: isDark
                  ? "linear-gradient(180deg, rgba(251,249,244,0.24) 0%, rgba(220,200,164,0.15) 54%, rgba(220,200,164,0.04) 100%)"
                  : "linear-gradient(180deg, rgba(17,18,20,0.16) 0%, rgba(17,18,20,0.09) 58%, rgba(140,45,35,0.04) 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                WebkitTextStroke: isDark
                  ? "1px rgba(220,200,164,0.22)"
                  : "1px rgba(17,18,20,0.16)",
              }}
            >
              {lang === "zh" ? "魏心怡" : "魏 心怡"}
            </h1>

            <div className="mt-5 flex items-center gap-5 opacity-35">
              <span
                className="h-px w-10 sm:w-20"
                style={{ backgroundColor: "var(--accent)" }}
              />
              <span className="font-mono text-[10px] tracking-[0.3em] uppercase">
                {CANDIDATE.targetRole[lang]}
              </span>
              <span
                className="h-px w-10 sm:w-20"
                style={{ backgroundColor: "var(--accent)" }}
              />
            </div>
          </div>
        </div>

        {/* === LAYER 1 (z-10): FULL-BLEED UNOBSTRUCTED 3D CHRONO-ASTROLABE === */}
        <div className="absolute inset-0 z-10">
          <ChronoAstrolabeScene
            theme={theme}
            scrollProgressRef={scrollProgressRef}
            hoveredAnchorId={hoveredAnchorId}
            focusedAnchorId={focusedAnchorId}
            onHoverAnchor={setHoveredAnchorId}
            onSelectAnchor={handleSelectAnchor}
            onProjectAnchors={handleProjectAnchors}
            inView={inView}
          />
        </div>

        {/* Soft Periphery Vignette */}
        <div
          className="pointer-events-none absolute inset-0 z-[15]"
          style={{
            background: isDark
              ? "radial-gradient(circle at 50% 50%, transparent 48%, rgba(6,7,9,0.55) 94%)"
              : "radial-gradient(circle at 50% 50%, transparent 50%, rgba(245,243,238,0.44) 94%)",
          }}
        />

        {/* === LAYER 2 (z-20): ALWAYS-OUTWARD 3D ORBITAL ANCHOR CALLOUTS === */}
        <div className="pointer-events-none absolute inset-0 z-20 hidden sm:block">
          {ASTROLABE_ANCHORS.map((anchor) => {
            const isHovered = hoveredAnchorId === anchor.id;
            const side = anchorSides[anchor.id] ?? "right";
            return (
              <div
                key={anchor.id}
                ref={(el) => {
                  anchorDomRefs.current[anchor.id] = el;
                }}
                className="absolute transition-transform duration-300 ease-out will-change-[left,top,opacity,transform]"
                style={{
                  left: "50%",
                  top: "50%",
                  opacity: 0,
                  transform:
                    side === "left"
                      ? "translate(calc(-100% - 10px), -50%)"
                      : "translate(10px, -50%)",
                }}
              >
                <button
                  onMouseEnter={() => {
                    setHoveredAnchorId(anchor.id);
                    setCursorHint(anchor.zh, anchor.jp);
                    soundEngine.playWatchTick(0.85);
                  }}
                  onMouseLeave={() => {
                    setHoveredAnchorId(null);
                    clearCursorHint();
                  }}
                  onClick={() => handleSelectAnchor(anchor.id)}
                  className="group flex items-center gap-3.5"
                >
                  {side === "right" && (
                    <span
                      className="h-[1.5px] transition-all duration-300"
                      style={{
                        width: isHovered ? "56px" : "34px",
                        backgroundColor: isHovered
                          ? "var(--accent)"
                          : "var(--border-strong)",
                        boxShadow: isHovered ? "0 0 10px var(--accent)" : "none",
                      }}
                    />
                  )}

                  <span
                    className="flex items-baseline gap-2.5 border-b pb-1.5 transition-all duration-200"
                    style={{
                      borderColor: isHovered ? "var(--accent)" : "transparent",
                    }}
                  >
                    <span
                      className="font-mono text-xs font-medium tracking-[0.2em]"
                      style={{
                        color: "var(--accent)",
                        textShadow: isHovered ? "0 0 14px var(--glow)" : "none",
                      }}
                    >
                      {anchor.code}
                    </span>
                    <span
                      className="whitespace-nowrap font-serif text-lg tracking-[0.14em] transition-all sm:text-[19px]"
                      style={{
                        color: "var(--fg)",
                        opacity: isHovered ? 1 : 0.92,
                        textShadow: isHovered ? "0 0 16px var(--glow)" : "none",
                      }}
                    >
                      {lang === "zh" ? anchor.zh : anchor.jp}
                    </span>
                  </span>

                  {side === "left" && (
                    <span
                      className="h-[1.5px] transition-all duration-300"
                      style={{
                        width: isHovered ? "56px" : "34px",
                        backgroundColor: isHovered
                          ? "var(--accent)"
                          : "var(--border-strong)",
                        boxShadow: isHovered ? "0 0 10px var(--accent)" : "none",
                      }}
                    />
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* === FOCUSED ANCHOR CINEMATIC PREVIEW === */}
        {focusedAnchor && (
          <>
            <div
              className="pointer-events-none absolute inset-y-0 z-20 w-[62%] transition-opacity duration-500"
              style={{
                right: panelIsRight ? 0 : "auto",
                left: panelIsRight ? "auto" : 0,
                background: isDark
                  ? panelIsRight
                    ? "linear-gradient(to left, rgba(6,7,9,0.92) 0%, rgba(6,7,9,0.74) 55%, transparent 100%)"
                    : "linear-gradient(to right, rgba(6,7,9,0.92) 0%, rgba(6,7,9,0.74) 55%, transparent 100%)"
                  : panelIsRight
                    ? "linear-gradient(to left, rgba(245,243,238,0.95) 0%, rgba(245,243,238,0.78) 55%, transparent 100%)"
                    : "linear-gradient(to right, rgba(245,243,238,0.95) 0%, rgba(245,243,238,0.78) 55%, transparent 100%)",
              }}
            />

            <div
              key={focusedAnchor.id}
              className={`pointer-events-auto absolute top-1/2 z-30 w-[calc(100%-2.5rem)] max-w-[460px] -translate-y-1/2 sm:max-w-[500px] ${
                panelIsRight
                  ? "right-5 sm:right-14 lg:right-20"
                  : "left-5 sm:left-14 lg:left-20"
              }`}
              style={{
                animation: "panelFadeUp 0.42s cubic-bezier(0.22, 1, 0.36, 1) forwards",
              }}
            >
              <button
                onClick={() => {
                  soundEngine.playStampClick();
                  setFocusedAnchorId(null);
                }}
                className="mb-5 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] uppercase opacity-70 transition-colors hover:text-[var(--accent)] hover:opacity-100"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                {lang === "zh" ? "返回全景 (ESC)" : "全体へ戻る (ESC)"}
              </button>

              <div className="flex items-baseline gap-3">
                <span
                  className="font-mono text-xs tracking-[0.24em]"
                  style={{ color: "var(--accent)" }}
                >
                  CHAPTER {SECTOR_META[focusedAnchor.id]?.roman ?? focusedAnchor.code}
                </span>
                <span className="font-mono text-[11px] opacity-45">
                  / {focusedAnchor.en}
                </span>
              </div>

              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-wide sm:text-4xl">
                {lang === "zh" ? focusedAnchor.zh : focusedAnchor.jp}
              </h2>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {lang === "zh"
                  ? SECTOR_META[focusedAnchor.id]?.subZh
                  : SECTOR_META[focusedAnchor.id]?.subJp}
              </p>

              <div
                className="mt-6 divide-y border-y"
                style={{ borderColor: "var(--border)" }}
              >
                {sectorPreview.map((row) => (
                  <button
                    key={row.index + row.title}
                    onClick={row.onClick}
                    className="group flex w-full items-center justify-between gap-4 py-3 text-left transition-colors hover:text-[var(--accent)]"
                  >
                    <div className="flex min-w-0 items-baseline gap-3">
                      <span
                        className="font-mono text-[11px] opacity-60 group-hover:opacity-100"
                        style={{ color: "var(--accent)" }}
                      >
                        {row.index}
                      </span>
                      <span className="truncate text-sm font-medium">{row.title}</span>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="font-mono text-[11px] opacity-55">
                        {row.meta}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-6">
                <button
                  onClick={() => scrollToSection(focusedAnchor.id)}
                  className="inline-flex items-center gap-2 border px-5 py-2.5 font-mono text-xs tracking-[0.16em] uppercase transition-all hover:opacity-90"
                  style={{
                    backgroundColor: "var(--accent)",
                    borderColor: "var(--accent)",
                    color: "var(--bg)",
                  }}
                >
                  {lang === "zh" ? "进入章节" : "セクションへ"}
                  <ArrowDownRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </>
        )}

        {/* === LAYER 3 (z-25): ULTRA-MINIMAL PERIPHERY CHROME (ZERO OBSTRUCTION OVER 3D SPHERE) === */}
        <div
          ref={chromeOverlayRef}
          className="pointer-events-none relative z-[25] mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between px-6 pb-7 pt-20 transition-opacity duration-300 sm:px-10"
        >
          {/* Minimal 2-line Top Corners */}
          <div className="flex items-start justify-between gap-4">
            <div className="font-mono text-[11px] tracking-[0.16em]">
              <div style={{ color: "var(--accent)" }}>
                {CANDIDATE.targetRole[lang]}
              </div>
              <div className="mt-1 opacity-60">
                {CANDIDATE.school[lang]} · 2027.04
              </div>
            </div>

            <div className="hidden text-right font-mono text-[11px] tracking-[0.16em] opacity-65 sm:block">
              <div style={{ color: "var(--accent)" }}>TOKYO · JST {clockText}</div>
              <div className="mt-1">
                {lang === "zh" ? "点击星盘坐标快速跳转" : "星盤の座標をクリックで移動"}
              </div>
            </div>
          </div>

          {/* Whisper-thin Bottom Scroll Bar (Doesn't Block the 3D Visual!) */}
          <div
            className="pointer-events-auto flex items-center justify-between border-t pt-3.5 font-mono text-[10.5px] tracking-[0.18em] uppercase"
            style={{ borderColor: "var(--border)" }}
          >
            <span className="opacity-60">
              {lang === "zh"
                ? "SCROLL · 核心数据与可视化简历在下方"
                : "SCROLL · 成果データと経歴マップへ"}
            </span>
            <button
              onClick={() => scrollToSection("resume")}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
              style={{ color: "var(--accent)" }}
            >
              {lang === "zh" ? "查看核心战绩与简历" : "成果と経歴を見る"}
              <ArrowDownRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
