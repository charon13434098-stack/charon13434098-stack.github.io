"use client";

import React from "react";
import { ArrowUpRight, Copy, Mail, Printer, X } from "lucide-react";
import { useArchive } from "@/context/ArchiveContext";
import { CANDIDATE, HEADLINE_RESULTS, RESUME_EXPERIENCES } from "@/data/portfolio";
import { soundEngine } from "@/lib/sound";

export default function ArchiveDrawer() {
  const { drawer, setDrawer, lang, copyEmail } = useArchive();

  if (!drawer) return null;

  const close = () => {
    soundEngine.playStampClick();
    setDrawer(null);
  };

  return (
    <div
      className="no-print fixed inset-0 z-[95] flex justify-end bg-black/65 backdrop-blur-sm"
      onClick={close}
    >
      <aside
        className="relative flex h-full w-full max-w-xl flex-col overflow-y-auto border-l p-6 sm:p-8"
        style={{
          backgroundColor: "var(--card)",
          borderColor: "var(--border-strong)",
          animation: "drawerSlideIn 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="mb-6 flex items-center justify-between border-b pb-4"
          style={{ borderColor: "var(--border)" }}
        >
          <span
            className="font-mono text-[11px] tracking-[0.22em] uppercase"
            style={{ color: "var(--accent)" }}
          >
            {drawer.type === "post"
              ? "SECTOR ZERO · POST DETAIL"
              : lang === "zh"
                ? "一页简历速览"
                : "1ページ経歴カード"}
          </span>
          <button
            onClick={close}
            className="grid h-8 w-8 place-items-center border transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            style={{ borderColor: "var(--border)" }}
            aria-label="Close drawer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {drawer.type === "post" && (
          <div className="space-y-6">
            <div>
              <span
                className="inline-block border px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] uppercase"
                style={{
                  borderColor: "var(--accent)",
                  color: "var(--accent)",
                  backgroundColor: "var(--accent-soft)",
                }}
              >
                {drawer.item.badge[lang]}
              </span>
              <h3 className="mt-3 font-serif text-2xl font-semibold">
                {drawer.item.title[lang]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {drawer.item.summary[lang]}
              </p>
            </div>

            <div
              className="overflow-hidden border"
              style={{
                borderColor: "var(--border-strong)",
                backgroundColor: "var(--surface)",
              }}
            >
              <img
                src={drawer.item.image}
                alt={drawer.item.title[lang]}
                className="mx-auto max-h-[420px] w-full object-contain"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div
                className="border p-4"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--band-elevated)",
                }}
              >
                <div className="font-mono text-[10px] tracking-[0.18em] uppercase opacity-55">
                  RESULT
                </div>
                <div
                  className="mt-1 font-mono text-xl font-semibold"
                  style={{ color: "var(--accent)" }}
                >
                  {drawer.item.metricPrimary[lang]}
                </div>
              </div>
              <div
                className="border p-4"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--band-elevated)",
                }}
              >
                <div className="font-mono text-[10px] tracking-[0.18em] uppercase opacity-55">
                  CONTEXT
                </div>
                <div className="mt-1 font-mono text-sm font-medium">
                  {drawer.item.metricSecondary[lang]}
                </div>
              </div>
            </div>

            <div
              className="border p-4"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--band-elevated)",
              }}
            >
              <div
                className="font-mono text-[10px] tracking-[0.18em] uppercase"
                style={{ color: "var(--accent)" }}
              >
                {lang === "zh" ? "互动与导流设计" : "企画・送客設計"}
              </div>
              <p className="mt-1.5 text-sm leading-relaxed">
                {drawer.item.mechanic[lang]}
              </p>
            </div>

            <div className="space-y-3">
              <div className="font-mono text-[10px] tracking-[0.18em] uppercase opacity-60">
                {lang === "zh" ? "复盘要点" : "振り返り"}
              </div>
              {drawer.item.insights.map((ins, i) => (
                <div
                  key={i}
                  className="flex gap-3 border-l-2 py-1 pl-3.5 text-sm leading-relaxed"
                  style={{
                    borderColor: "var(--accent)",
                    color: "var(--muted)",
                  }}
                >
                  <span>{ins[lang]}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {drawer.type === "quickview" && (
          <div className="space-y-6">
            <div>
              <h3 className="font-serif text-3xl font-semibold">
                {lang === "zh" ? CANDIDATE.nameZh : CANDIDATE.nameJp}
                <span className="ml-3 font-mono text-xs tracking-[0.2em] opacity-55">
                  {CANDIDATE.nameEn}
                </span>
              </h3>
              <p
                className="mt-1.5 font-mono text-xs tracking-[0.08em]"
                style={{ color: "var(--accent)" }}
              >
                {CANDIDATE.targetRole[lang]}
              </p>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {CANDIDATE.school[lang]} · GPA 3.9/4.0 · {CANDIDATE.graduation[lang]}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {HEADLINE_RESULTS.map((m) => (
                <div
                  key={m.source + m.num}
                  className="border p-3.5"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--band-elevated)",
                  }}
                >
                  <div className="font-mono text-[9.5px] tracking-[0.14em] opacity-55">
                    {m.source}
                  </div>
                  <div
                    className="mt-1 font-mono text-xl font-semibold"
                    style={{ color: "var(--accent)" }}
                  >
                    {m.num}
                  </div>
                  <div className="mt-1 text-xs leading-snug" style={{ color: "var(--muted)" }}>
                    {m.sub[lang]}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2.5">
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-55">
                {lang === "zh" ? "核心经历" : "主な経歴"}
              </div>
              {RESUME_EXPERIENCES.map((e) => (
                <div
                  key={e.id}
                  className="border p-3.5"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--band-elevated)",
                  }}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold">{e.org}</span>
                    <span className="font-mono text-[10.5px] opacity-60">{e.period}</span>
                  </div>
                  <div className="mt-1 text-xs" style={{ color: "var(--muted)" }}>
                    {e.role[lang]} · {e.metrics.join(" / ")}
                  </div>
                </div>
              ))}
            </div>

            <div
              className="space-y-3 border-t pt-5"
              style={{ borderColor: "var(--border)" }}
            >
              <div className="font-mono text-xs tracking-[0.04em] opacity-85">
                {CANDIDATE.email} · {CANDIDATE.phoneCn} / {CANDIDATE.phoneJp}
              </div>
              <div className="flex flex-wrap gap-2.5">
                <button
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 border px-4 py-2 font-mono text-xs tracking-[0.12em] transition-all hover:opacity-90"
                  style={{
                    backgroundColor: "var(--accent)",
                    borderColor: "var(--accent)",
                    color: "var(--bg)",
                  }}
                >
                  <Copy className="h-3.5 w-3.5" />
                  {lang === "zh" ? "复制邮箱" : "メールコピー"}
                </button>
                <a
                  href={`mailto:${CANDIDATE.email}`}
                  className="inline-flex items-center gap-2 border px-4 py-2 font-mono text-xs tracking-[0.12em] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  style={{ borderColor: "var(--border-strong)" }}
                >
                  <Mail className="h-3.5 w-3.5" />
                  {lang === "zh" ? "发送邮件" : "メール送信"}
                </a>
                <a
                  href={CANDIDATE.yekeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border px-3.5 py-2 font-mono text-xs transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  style={{ borderColor: "var(--border-strong)" }}
                >
                  Yeke Bowl
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  onClick={() => {
                    setDrawer(null);
                    setTimeout(() => window.print(), 150);
                  }}
                  className="inline-flex items-center gap-1.5 border px-3.5 py-2 font-mono text-xs transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  style={{ borderColor: "var(--border-strong)" }}
                >
                  <Printer className="h-3.5 w-3.5" />
                  PDF
                </button>
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
