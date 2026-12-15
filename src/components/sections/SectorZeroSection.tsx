"use client";

import React, { useState } from "react";
import { ArrowUpRight, Eye, MapPin } from "lucide-react";
import { useArchive } from "@/context/ArchiveContext";
import { SECTOR_ZERO, CANDIDATE } from "@/data/portfolio";
import { soundEngine } from "@/lib/sound";

export default function SectorZeroSection() {
  const { lang, setDrawer, setCursorHint, clearCursorHint } = useArchive();
  const [activeCircle, setActiveCircle] = useState<"anime" | "motorsport" | "music">("music");

  const currentAngle =
    SECTOR_ZERO.subcultures.find((s) => s.id === activeCircle) ??
    SECTOR_ZERO.subcultures[0];

  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const reelsArc = circumference * (SECTOR_ZERO.reelsCount / SECTOR_ZERO.totalPosts);

  return (
    <section
      id="sector-zero"
      className="relative border-t py-20 sm:py-28"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--bg)",
      }}
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10">
        {/* Section Header */}
        <div className="mb-10 grid gap-6 lg:grid-cols-[120px_1fr_auto] lg:items-end">
          <div>
            <span
              className="inline-block border-b-2 pb-1.5 font-mono text-xs font-medium tracking-[0.24em]"
              style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
            >
              CASE 02
            </span>
          </div>
          <div>
            <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              {SECTOR_ZERO.title[lang]}
            </h2>
            <p className="mt-2.5 max-w-3xl text-sm leading-relaxed sm:text-[15px]" style={{ color: "var(--muted)" }}>
              {SECTOR_ZERO.subtitle[lang]}
            </p>
          </div>
          <div className="font-mono text-xs tracking-[0.14em] lg:text-right">
            <div style={{ color: "var(--accent)" }}>{SECTOR_ZERO.period}</div>
            <a
              href={CANDIDATE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1 opacity-75 transition-colors hover:text-[var(--accent)] hover:opacity-100"
            >
              {SECTOR_ZERO.handle} · 5.2K
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* VISUAL DATA DASHBOARD: 5.2K Follower Base Efficiency + Content Mix Donut */}
        <div className="mb-10 grid gap-6 lg:grid-cols-[0.86fr_1.44fr]">
          {/* Chart 1: Reels Ratio Donut */}
          <div
            className="flex flex-col justify-between border p-6"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--card)",
            }}
          >
            <div className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.18em] uppercase">
              <span style={{ color: "var(--accent)" }}>
                {lang === "zh" ? "任期产出结构" : "制作構成（4ヶ月）"}
              </span>
              <span className="opacity-55">35 POSTS</span>
            </div>

            <div className="my-5 flex flex-wrap items-center justify-center gap-7 sm:justify-start">
              <svg
                width="132"
                height="132"
                viewBox="0 0 132 132"
                className="shrink-0"
                role="img"
                aria-label="Reels 71.4%"
              >
                <circle
                  cx="66"
                  cy="66"
                  r={radius}
                  fill="none"
                  stroke="var(--border-strong)"
                  strokeWidth="12"
                />
                <circle
                  cx="66"
                  cy="66"
                  r={radius}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="12"
                  strokeDasharray={`${reelsArc} ${circumference}`}
                  transform="rotate(-90 66 66)"
                />
                <text
                  x="66"
                  y="62"
                  textAnchor="middle"
                  fill="var(--fg)"
                  fontFamily="var(--font-mono)"
                  fontSize="21"
                  fontWeight="600"
                >
                  71.4%
                </text>
                <text
                  x="66"
                  y="81"
                  textAnchor="middle"
                  fill="var(--muted)"
                  fontFamily="var(--font-mono)"
                  fontSize="10"
                >
                  REELS
                </text>
              </svg>

              <div className="space-y-3 text-xs">
                <div className="flex items-center gap-2.5">
                  <span className="h-3 w-3 shrink-0" style={{ backgroundColor: "var(--accent)" }} />
                  <div>
                    <div className="font-mono text-sm font-semibold">25 Reels</div>
                    <div style={{ color: "var(--muted)" }}>
                      {lang === "zh" ? "主力破圈与赛事回流" : "新規リーチ・現地熱量"}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="h-3 w-3 shrink-0" style={{ backgroundColor: "var(--border-strong)" }} />
                  <div>
                    <div className="font-mono text-sm font-semibold">
                      {lang === "zh" ? "10 图文帖" : "10 フィード"}
                    </div>
                    <div style={{ color: "var(--muted)" }}>
                      {lang === "zh" ? "壁纸解锁与单品种草" : "壁紙企画・商品訴求"}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="border-t pt-3.5 font-mono text-[11px] opacity-75"
              style={{ borderColor: "var(--border)" }}
            >
              {lang === "zh"
                ? "账号体量 5.2K 粉丝，用高比例 Reels + 互动解锁跑出超高穿透率。"
                : "5.2Kフォロワー規模に対し、Reels中心＋参加型施策で高効率な拡散を実現。"}
            </div>
          </div>

          {/* Chart 2: 5.2K Account Scale vs Actual Post Performance */}
          <div
            className="flex flex-col justify-between border p-6"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--card)",
            }}
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] tracking-[0.18em] uppercase">
              <span style={{ color: "var(--accent)" }}>
                {lang === "zh"
                  ? "5.2K 粉丝盘子上的单帖互动爆发力"
                  : "5.2Kフォロワー規模での単体投稿パフォーマンス"}
              </span>
              <span className="opacity-65">59% LIKE/FOLLOWER · 54.6% C/L</span>
            </div>

            <div className="space-y-4">
              {SECTOR_ZERO.posts.map((post) => {
                const likePct = Math.round((post.likes / 3600) * 100);
                const commentPct = post.comments
                  ? Math.round((post.comments / 3600) * 100)
                  : 0;
                const vsFollowers = ((post.likes / SECTOR_ZERO.followers) * 100).toFixed(1);
                return (
                  <div key={post.id} className="space-y-1.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs sm:text-[13px]">
                      <span className="font-semibold">{post.title[lang]}</span>
                      <span className="font-mono text-xs">
                        <span style={{ color: "var(--accent)" }}>
                          {post.likes.toLocaleString()} {lang === "zh" ? "赞" : "いいね"} ({vsFollowers}% {lang === "zh" ? "赞粉比" : "対フォロワー"})
                        </span>
                        {post.comments ? (
                          <span className="ml-2.5 text-emerald-400">
                            + {post.comments.toLocaleString()} {lang === "zh" ? "评 (54.6% 评赞比)" : "コメント (54.6%)"}
                          </span>
                        ) : null}
                      </span>
                    </div>

                    <div
                      className="flex h-3.5 w-full overflow-hidden"
                      style={{ backgroundColor: "var(--surface)" }}
                    >
                      <div
                        className="h-full"
                        style={{
                          width: `${likePct}%`,
                          backgroundColor: "var(--accent)",
                        }}
                      />
                      {commentPct > 0 && (
                        <div
                          className="h-full border-l border-black/30 bg-emerald-400/90"
                          style={{ width: `${commentPct}%` }}
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-3.5 font-mono text-[10.5px]"
              style={{ borderColor: "var(--border)", color: "var(--muted)" }}
            >
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5" style={{ backgroundColor: "var(--accent)" }} />
                  {lang === "zh" ? "点赞数" : "いいね"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 bg-emerald-400/90" />
                  {lang === "zh" ? "评论数（1,238 评论 = 23.8% 粉丝参与留言）" : "コメント（1,238件 = 23.8%）"}
                </span>
              </div>
              <span style={{ color: "var(--accent)" }}>BASE: 5,200 FOLLOWERS</span>
            </div>
          </div>
        </div>

        {/* 3 Real Visual Exhibit Cards */}
        <div className="mb-10 grid gap-6 md:grid-cols-3">
          {SECTOR_ZERO.posts.map((post) => (
            <article
              key={post.id}
              onClick={() => {
                soundEngine.playBrassChime();
                setDrawer({ type: "post", item: post });
              }}
              onMouseEnter={() => {
                soundEngine.playWatchTick(0.7);
                setCursorHint("查看原图与复盘", "原画と分析を見る");
              }}
              onMouseLeave={clearCursorHint}
              className="group relative flex cursor-pointer flex-col overflow-hidden border transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]"
              style={{
                borderColor: post.highlight ? "var(--accent)" : "var(--border)",
                backgroundColor: "var(--surface)",
                boxShadow: "var(--paper-shadow)",
              }}
            >
              <div
                className="relative aspect-[4/4.2] w-full overflow-hidden border-b"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--card)",
                }}
              >
                <img
                  src={post.image}
                  alt={post.title[lang]}
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/70 via-black/30 to-transparent p-3.5">
                  <span
                    className="border px-2 py-0.5 font-mono text-[10px] tracking-[0.14em] uppercase backdrop-blur-md"
                    style={{
                      borderColor: "rgba(220,200,164,0.55)",
                      backgroundColor: "rgba(6,7,9,0.68)",
                      color: "#f3f0ea",
                    }}
                  >
                    {post.badge[lang]}
                  </span>
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-black/60 text-[#f3f0ea] opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                    <Eye className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-serif text-lg font-semibold leading-snug transition-colors group-hover:text-[var(--accent)]">
                    {post.title[lang]}
                  </h3>

                  <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono">
                    <span
                      className="text-base font-semibold"
                      style={{ color: "var(--accent)" }}
                    >
                      {post.metricPrimary[lang]}
                    </span>
                    <span className="text-xs opacity-65">
                      {post.metricSecondary[lang]}
                    </span>
                  </div>

                  <p
                    className="mt-3 text-[13px] leading-relaxed"
                    style={{ color: "var(--muted)" }}
                  >
                    {post.summary[lang]}
                  </p>
                </div>

                <div
                  className="mt-4 flex items-center justify-between border-t pt-3 font-mono text-[10.5px] tracking-[0.12em] uppercase opacity-70 transition-opacity group-hover:opacity-100"
                  style={{ borderColor: "var(--border)" }}
                >
                  <span>{lang === "zh" ? "查看原图与复盘" : "詳細を見る"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Subculture Audience Split + Offline Tokyo / 2027 F1 Suzuka Highlight */}
        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.95fr]">
          <div
            className="border p-6"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--band-bg)",
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="font-mono text-[11px] tracking-[0.2em] uppercase"
                style={{ color: "var(--accent)" }}
              >
                {lang === "zh"
                  ? "三类粉丝圈层怎么拆分开头与 CTA"
                  : "3界隈別の冒頭フック・CTA設計"}
              </span>
              <span className="font-mono text-[10px] opacity-55">
                AUDIENCE SPLIT
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2" role="tablist">
              {SECTOR_ZERO.subcultures.map((circle) => {
                const isActive = circle.id === activeCircle;
                return (
                  <button
                    key={circle.id}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      soundEngine.playStampClick();
                      setActiveCircle(circle.id);
                    }}
                    className="border px-3.5 py-2 font-mono text-xs transition-all"
                    style={{
                      borderColor: isActive ? "var(--accent)" : "var(--border)",
                      backgroundColor: isActive
                        ? "var(--accent)"
                        : "var(--card)",
                      color: isActive ? "var(--bg)" : "var(--fg)",
                    }}
                  >
                    {circle.label[lang]}
                  </button>
                );
              })}
            </div>

            <div
              key={currentAngle.id}
              className="mt-5 grid gap-3.5 sm:grid-cols-2"
              style={{ animation: "panelFadeUp 0.28s ease-out" }}
            >
              <div
                className="border p-4"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--card)" }}
              >
                <div className="font-mono text-[10px] tracking-[0.16em] uppercase" style={{ color: "var(--accent)" }}>
                  {lang === "zh" ? "开头钩子" : "冒頭フック"}
                </div>
                <p className="mt-2 text-[13px] leading-relaxed" style={{ color: "var(--muted)" }}>
                  {currentAngle.hook[lang]}
                </p>
              </div>
              <div
                className="border p-4"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--card)" }}
              >
                <div className="font-mono text-[10px] tracking-[0.16em] uppercase" style={{ color: "var(--accent)" }}>
                  {lang === "zh" ? "文案口径" : "コピー・トーン"}
                </div>
                <p className="mt-2 text-[13px] leading-relaxed" style={{ color: "var(--muted)" }}>
                  {currentAngle.copyTone[lang]}
                </p>
              </div>
              <div
                className="border p-4 sm:col-span-2"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--card)" }}
              >
                <div className="font-mono text-[10px] tracking-[0.16em] uppercase" style={{ color: "var(--accent)" }}>
                  {lang === "zh" ? "互动与导流" : "参加導線・送客"}
                </div>
                <p className="mt-2 text-[13px] leading-relaxed">
                  {currentAngle.trigger[lang]}
                </p>
              </div>
            </div>
          </div>

          {/* Offline Tokyo / 2027 F1 Suzuka Exhibition Card */}
          <div
            className="flex flex-col justify-between border p-6"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--card)",
            }}
          >
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] uppercase" style={{ color: "var(--accent)" }}>
                <MapPin className="h-3.5 w-3.5" />
                <span>TOKYO OFFLINE · 2027 F1 SUZUKA</span>
              </div>
              <h3 className="mt-3 font-serif text-xl font-semibold leading-snug">
                {SECTOR_ZERO.offlineHighlight.title[lang]}
              </h3>
              <p className="mt-3 text-[13.5px] leading-relaxed" style={{ color: "var(--muted)" }}>
                {SECTOR_ZERO.offlineHighlight.desc[lang]}
              </p>
            </div>

            <div
              className="mt-6 grid grid-cols-2 gap-3 border-t pt-4 font-mono text-xs"
              style={{ borderColor: "var(--border)" }}
            >
              <div>
                <div className="text-[10px] opacity-55">TOOLS</div>
                <div className="mt-1">Later · Iconosquare · Notion</div>
              </div>
              <div>
                <div className="text-[10px] opacity-55">CREATIVE</div>
                <div className="mt-1">Airtable · Canva · CapCut</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
