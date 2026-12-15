"use client";

import React from "react";
import { ArrowDownRight, GraduationCap } from "lucide-react";
import { useArchive } from "@/context/ArchiveContext";
import {
  HEADLINE_RESULTS,
  RESUME_EXPERIENCES,
  EDUCATION_RECORDS,
} from "@/data/portfolio";
import { soundEngine } from "@/lib/sound";

export default function ResumeTimelineSection() {
  const { lang } = useArchive();

  const jumpTo = (id: string) => {
    soundEngine.playBrassChime();
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = (
      window as unknown as { __lenis?: { scrollTo: (t: HTMLElement) => void } }
    ).__lenis;
    if (lenis) lenis.scrollTo(el);
    else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="resume"
      className="relative border-t py-20 sm:py-28"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--band-bg)",
      }}
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10">
        {/* === 1. BIG-NUMBER RESULTS SCOREBOARD (CLEAR, HIGH-CONTRAST, BELOW HERO) === */}
        <div className="mb-16">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
            <span
              className="border-b-2 pb-1.5 font-mono text-xs font-medium tracking-[0.24em]"
              style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
            >
              KEY RESULTS · 01
            </span>
            <span className="font-mono text-xs opacity-60">
              {lang === "zh"
                ? "点击任意指标直达对应案例数据图"
                : "各指標をクリックすると詳細データへ移動します"}
            </span>
          </div>

          <div
            className="grid gap-px border sm:grid-cols-2 lg:grid-cols-4"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--border-strong)",
              boxShadow: "var(--paper-shadow)",
            }}
          >
            {HEADLINE_RESULTS.map((item) => (
              <button
                key={item.source + item.num}
                onClick={() => jumpTo(item.target)}
                className="group flex flex-col justify-between p-6 text-left transition-colors hover:bg-[var(--surface)] sm:p-7"
                style={{ backgroundColor: "var(--card)" }}
              >
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] uppercase opacity-55">
                  <span>{item.source}</span>
                  <ArrowDownRight className="h-3.5 w-3.5 opacity-40 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:opacity-100" />
                </div>

                <div className="my-5 flex items-baseline gap-2">
                  <span
                    className="font-mono text-4xl font-semibold tracking-tight sm:text-5xl"
                    style={{ color: "var(--accent)" }}
                  >
                    {item.num}
                  </span>
                  <span className="text-xs font-medium opacity-75">
                    {item.unit[lang]}
                  </span>
                </div>

                <div
                  className="border-t pt-3 text-xs leading-relaxed sm:text-[13px]"
                  style={{ borderColor: "var(--border)", color: "var(--muted)" }}
                >
                  {item.sub[lang]}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* === 2. VISUALIZED RESUME TIMELINE (FULL EXPERIENCE FROM RESUME PDF) === */}
        <div className="mb-10 grid gap-6 lg:grid-cols-[120px_1fr_auto] lg:items-end">
          <div>
            <span
              className="inline-block border-b-2 pb-1.5 font-mono text-xs font-medium tracking-[0.24em]"
              style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
            >
              RESUME
            </span>
          </div>
          <div>
            <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              {lang === "zh" ? "可视化工作与项目履历" : "ビジュアル経歴・実績マップ"}
            </h2>
            <p
              className="mt-2 max-w-3xl text-sm leading-relaxed"
              style={{ color: "var(--muted)" }}
            >
              {lang === "zh"
                ? "两段日本一线实习（社媒内容运营 + 士业产品经理）+ 两个独立落地项目，全部附可核验结果。"
                : "日本でのインターン2社（SNS運用・プロダクトPM）と2つの自走プロジェクトを一覧化。"}
            </p>
          </div>
          <div className="font-mono text-xs tracking-[0.14em] opacity-65 lg:text-right">
            2025 — 2027.04
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {RESUME_EXPERIENCES.map((exp, idx) => (
            <div
              key={exp.id}
              onClick={() => jumpTo(exp.anchorId)}
              className="group flex cursor-pointer flex-col justify-between border p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--card)",
              }}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <span style={{ color: "var(--accent)" }}>
                    0{idx + 1} · {exp.period}
                  </span>
                  <span className="opacity-55">{exp.location[lang]}</span>
                </div>

                <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif text-xl font-semibold transition-colors group-hover:text-[var(--accent)]">
                    {exp.org}
                  </h3>
                  <span
                    className="border px-2 py-0.5 font-mono text-[10px] tracking-[0.1em]"
                    style={{
                      borderColor: "var(--border-strong)",
                      color: "var(--muted)",
                    }}
                  >
                    {exp.tag[lang]}
                  </span>
                </div>

                <div className="mt-1 text-xs font-medium opacity-75">
                  {exp.role[lang]}
                </div>

                {/* Scannable Metric Chips */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {exp.metrics.map((m) => (
                    <span
                      key={m}
                      className="border px-2.5 py-1 font-mono text-xs font-semibold"
                      style={{
                        borderColor: "var(--accent)",
                        backgroundColor: "var(--accent-soft)",
                        color: "var(--accent)",
                      }}
                    >
                      {m}
                    </span>
                  ))}
                </div>

                <p
                  className="mt-4 text-[13.5px] leading-relaxed"
                  style={{ color: "var(--muted)" }}
                >
                  {exp.summary[lang]}
                </p>
              </div>

              <div
                className="mt-5 flex items-center justify-between border-t pt-3 font-mono text-[11px] opacity-65 transition-opacity group-hover:opacity-100"
                style={{ borderColor: "var(--border)" }}
              >
                <span>
                  {lang === "zh" ? "查看该段完整数据图表" : "詳細データ・成果を見る"}
                </span>
                <ArrowDownRight
                  className="h-3.5 w-3.5"
                  style={{ color: "var(--accent)" }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* === 3. EDUCATION VISUAL BAND (CHUO UNIV TOP 5% & XINJIANG UNIV TOP 10%) === */}
        <div
          className="mt-6 grid gap-5 border p-6 md:grid-cols-2"
          style={{
            borderColor: "var(--border-strong)",
            backgroundColor: "var(--card)",
          }}
        >
          {EDUCATION_RECORDS.map((edu) => (
            <div
              key={edu.period}
              className="flex flex-col justify-between border p-5"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--band-elevated)",
              }}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <span className="inline-flex items-center gap-1.5" style={{ color: "var(--accent)" }}>
                    <GraduationCap className="h-3.5 w-3.5" />
                    {edu.period}
                  </span>
                  <span className="opacity-55">{edu.location[lang]}</span>
                </div>

                <h3 className="mt-2.5 font-serif text-lg font-semibold">
                  {edu.school[lang]}
                </h3>
                <div className="mt-0.5 text-xs opacity-75">
                  {edu.degree[lang]}
                </div>
                <p
                  className="mt-2.5 text-xs leading-relaxed"
                  style={{ color: "var(--muted)" }}
                >
                  {edu.detail[lang]}
                </p>
              </div>

              {/* Visual GPA & Ranking Bar */}
              <div className="mt-4 space-y-1.5 border-t pt-3.5" style={{ borderColor: "var(--border)" }}>
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="font-semibold" style={{ color: "var(--accent)" }}>
                    {edu.gpa}
                  </span>
                  <span className="font-semibold">{edu.rank[lang]}</span>
                </div>
                <div
                  className="h-1.5 w-full overflow-hidden"
                  style={{ backgroundColor: "var(--surface)" }}
                >
                  <div
                    className="h-full"
                    style={{
                      width: `${edu.rankPct}%`,
                      backgroundColor: "var(--accent)",
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
