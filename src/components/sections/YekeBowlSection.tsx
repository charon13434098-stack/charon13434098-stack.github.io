"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useArchive } from "@/context/ArchiveContext";
import { YEKE_BOWL } from "@/data/portfolio";

export default function YekeBowlSection() {
  const { lang, setCursorHint, clearCursorHint } = useArchive();

  return (
    <section
      id="yeke-bowl"
      className="relative border-t py-20 sm:py-28"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--bg)",
      }}
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10">
        <div className="mb-10 grid gap-6 lg:grid-cols-[120px_1fr_auto] lg:items-end">
          <div>
            <span
              className="inline-block border-b-2 pb-1.5 font-mono text-xs font-medium tracking-[0.24em]"
              style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
            >
              PROJECT 04
            </span>
          </div>
          <div>
            <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              {YEKE_BOWL.title[lang]}
            </h2>
            <p
              className="mt-2.5 max-w-3xl text-sm leading-relaxed sm:text-[15px]"
              style={{ color: "var(--muted)" }}
            >
              {YEKE_BOWL.subtitle[lang]}
            </p>
          </div>
          <div className="font-mono text-xs tracking-[0.14em] lg:text-right">
            <div style={{ color: "var(--accent)" }}>
              LAUNCHED {YEKE_BOWL.launched}
            </div>
            <a
              href={YEKE_BOWL.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1 underline decoration-dotted underline-offset-4 transition-colors hover:text-[var(--accent)]"
            >
              {YEKE_BOWL.domain}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.06fr_1fr] lg:items-stretch">
          <div
            className="flex flex-col overflow-hidden border"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--card)",
              boxShadow: "var(--paper-shadow)",
            }}
          >
            <div
              className="flex items-center justify-between gap-3 border-b px-4 py-3"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--surface)",
              }}
            >
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full opacity-35" style={{ backgroundColor: "var(--fg)" }} />
                <span className="h-2.5 w-2.5 rounded-full opacity-35" style={{ backgroundColor: "var(--fg)" }} />
                <span className="h-2.5 w-2.5 rounded-full opacity-35" style={{ backgroundColor: "var(--fg)" }} />
              </div>

              <a
                href={YEKE_BOWL.url}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setCursorHint("访问线上网站", "公開サイトを開く")}
                onMouseLeave={clearCursorHint}
                className="flex items-center gap-1.5 border px-3.5 py-1 font-mono text-[11px] tracking-[0.06em] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--bg)",
                }}
              >
                <span>https://{YEKE_BOWL.domain}</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>

              <span
                className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em]"
                style={{ color: "var(--accent)" }}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
                LIVE
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                <div
                  className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border bg-white p-1.5 shadow-md"
                  style={{ borderColor: "var(--border-strong)" }}
                >
                  <img
                    src={YEKE_BOWL.logo}
                    alt="椰壳碗 Yeke Bowl Logo"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-semibold">
                    椰壳碗 Yeke Bowl
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed sm:text-[13px]" style={{ color: "var(--muted)" }}>
                    {lang === "zh"
                      ? "独立发起并上线运营 · 真实访问与社群数据"
                      : "単独企画・公開・運営 · 実運用データ"}
                  </p>
                </div>
              </div>

              {/* Visual Traction Bars */}
              <div
                className="mt-7 space-y-4 border p-5"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--band-elevated)",
                }}
              >
                {YEKE_BOWL.stats.map((st, i) => (
                  <div key={i} className="space-y-1.5">
                    <div className="flex items-baseline justify-between text-xs sm:text-[13px]">
                      <span style={{ color: "var(--muted)" }}>{st.label[lang]}</span>
                      <span
                        className="font-mono text-lg font-semibold"
                        style={{ color: "var(--accent)" }}
                      >
                        {st.value}
                      </span>
                    </div>
                    <div
                      className="h-3 w-full overflow-hidden"
                      style={{ backgroundColor: "var(--surface)" }}
                    >
                      <div
                        className="h-full"
                        style={{
                          width: `${st.pct}%`,
                          backgroundColor: "var(--accent)",
                          opacity: 1 - i * 0.16,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div
            className="flex flex-col justify-between border p-6 sm:p-8"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--card)",
            }}
          >
            <div className="space-y-4">
              <div
                className="font-mono text-[11px] tracking-[0.2em] uppercase"
                style={{ color: "var(--accent)" }}
              >
                {lang === "zh" ? "产品设计与治理拆解" : "企画・実装・コミュニティ統治"}
              </div>

              {YEKE_BOWL.ownership.map((item) => (
                <div
                  key={item.id}
                  className="border p-4"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--band-elevated)",
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="font-mono text-xs font-semibold"
                      style={{ color: "var(--accent)" }}
                    >
                      {item.step}
                    </span>
                    <span className="text-sm font-semibold">
                      {item.title[lang]}
                    </span>
                  </div>
                  <p
                    className="mt-2 text-xs leading-relaxed sm:text-[13px]"
                    style={{ color: "var(--muted)" }}
                  >
                    {item.desc[lang]}
                  </p>
                </div>
              ))}
            </div>

            <div
              className="mt-5 flex items-center justify-between border-t pt-4"
              style={{ borderColor: "var(--border)" }}
            >
              <span className="font-mono text-[11px] opacity-60">
                CODEX · SUPABASE · LIVE OPS
              </span>
              <a
                href={YEKE_BOWL.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs"
                style={{ color: "var(--accent)" }}
              >
                {lang === "zh" ? "打开 charon134340.uk" : "サイトを開く"}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
