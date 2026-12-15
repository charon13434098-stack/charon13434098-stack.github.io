"use client";

import React from "react";
import { useArchive } from "@/context/ArchiveContext";
import { SHIP_CASE } from "@/data/portfolio";

export default function ShipProductSection() {
  const { lang } = useArchive();

  return (
    <section
      id="ship-pm"
      className="relative border-t py-20 sm:py-28"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--band-bg)",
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
              CASE 03
            </span>
          </div>
          <div>
            <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              {SHIP_CASE.title[lang]}
            </h2>
            <p
              className="mt-2.5 max-w-3xl text-sm leading-relaxed sm:text-[15px]"
              style={{ color: "var(--muted)" }}
            >
              {SHIP_CASE.subtitle[lang]}
            </p>
          </div>
          <div className="font-mono text-xs tracking-[0.14em] lg:text-right">
            <div style={{ color: "var(--accent)" }}>{SHIP_CASE.period}</div>
            <div className="mt-1 opacity-60">
              {SHIP_CASE.company} · {SHIP_CASE.role[lang]}
            </div>
          </div>
        </div>

        {/* TWO VISUAL RESULT CHARTS: A/B Test Lift + Registration Funnel */}
        <div className="mb-10 grid gap-6 lg:grid-cols-2">
          {/* Chart A: A/B Test Result (+4.6pp Direct Send Lift) */}
          <div
            className="flex flex-col justify-between border p-6 sm:p-7"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--card)",
              boxShadow: "var(--paper-shadow)",
            }}
          >
            <div>
              <div className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.18em] uppercase">
                <span style={{ color: "var(--accent)" }}>
                  {lang === "zh" ? "A/B 测试核心结果" : "A/Bテスト成果"}
                </span>
                <span className="opacity-55">CONCISE VS POLITE DRAFT</span>
              </div>

              <div className="mt-5 flex flex-wrap items-baseline gap-3">
                <span
                  className="font-mono text-4xl font-semibold sm:text-5xl"
                  style={{ color: "var(--accent)" }}
                >
                  {lang === "zh" ? "+4.6 个百分点" : "+4.6 pt"}
                </span>
                <span className="text-xs font-medium opacity-75">
                  {lang === "zh"
                    ? "简洁版直接发送比例领先"
                    : "簡潔版の直接送信率が上回る"}
                </span>
              </div>

              {/* Clean Relative Bar Visual */}
              <div className="mt-6 space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span style={{ color: "var(--muted)" }}>
                      {SHIP_CASE.abTest.politeNote[lang]}
                    </span>
                    <span className="font-mono opacity-65">BASELINE</span>
                  </div>
                  <div
                    className="h-4 w-full overflow-hidden"
                    style={{ backgroundColor: "var(--surface)" }}
                  >
                    <div
                      className="h-full"
                      style={{
                        width: "66%",
                        backgroundColor: "var(--border-strong)",
                      }}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold">
                      {SHIP_CASE.abTest.conciseNote[lang]}
                    </span>
                    <span
                      className="font-mono font-semibold"
                      style={{ color: "var(--accent)" }}
                    >
                      +4.6pp WIN
                    </span>
                  </div>
                  <div
                    className="h-4 w-full overflow-hidden"
                    style={{ backgroundColor: "var(--surface)" }}
                  >
                    <div
                      className="h-full"
                      style={{
                        width: "86%",
                        backgroundColor: "var(--accent)",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <p
              className="mt-6 border-t pt-4 text-[13px] leading-relaxed"
              style={{ borderColor: "var(--border)", color: "var(--muted)" }}
            >
              {SHIP_CASE.abTest.summary[lang]}
            </p>
          </div>

          {/* Chart B: SQL Registration -> Email Binding Drop-Off Funnel */}
          <div
            className="flex flex-col justify-between border p-6 sm:p-7"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--card)",
              boxShadow: "var(--paper-shadow)",
            }}
          >
            <div>
              <div className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.18em] uppercase">
                <span style={{ color: "var(--accent)" }}>
                  {lang === "zh" ? "SQL 漏斗流失定位与改进" : "SQL離脱ファネル特定・改善"}
                </span>
                <span className="opacity-55">FUNNEL DIAGNOSIS</span>
              </div>

              <div className="mt-6 space-y-4">
                {SHIP_CASE.funnel.map((stage) => (
                  <div key={stage.step} className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-[13px]">
                      <span className="font-medium">
                        <span
                          className="mr-2 font-mono text-[11px]"
                          style={{ color: "var(--accent)" }}
                        >
                          {stage.step}
                        </span>
                        {stage.label[lang]}
                      </span>
                      <span
                        className="font-mono text-[11px] font-semibold"
                        style={{
                          color: stage.alert ? "#f87171" : "var(--muted)",
                        }}
                      >
                        {stage.status[lang]}
                      </span>
                    </div>

                    <div
                      className="h-7 w-full overflow-hidden border"
                      style={{
                        borderColor: stage.alert
                          ? "rgba(248, 113, 113, 0.55)"
                          : "var(--border)",
                        backgroundColor: "var(--surface)",
                      }}
                    >
                      <div
                        className="flex h-full items-center px-3 font-mono text-[10px] tracking-[0.14em]"
                        style={{
                          width: `${stage.width}%`,
                          backgroundColor: stage.alert
                            ? "rgba(248, 113, 113, 0.25)"
                            : "var(--accent-soft)",
                          color: stage.alert ? "#fca5a5" : "var(--accent)",
                        }}
                      >
                        {stage.alert
                          ? lang === "zh"
                            ? "最大流失点：用户顾虑邮箱授权"
                            : "最大離脱：メール連携への不安"
                          : stage.step === "01"
                            ? "ENTRY"
                            : lang === "zh"
                              ? "纳入绑定引导与隐私说明迭代"
                              : "ガイド・説明改善へ反映"}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="mt-6 border-t pt-4 text-[13px] leading-relaxed"
              style={{ borderColor: "var(--border)", color: "var(--muted)" }}
            >
              {lang === "zh"
                ? "把定量漏斗（SQL）和定性深访（24 位律师/税理士）合在一起看：先定位「卡在哪一步」，再问出「为什么不敢授权」，带着清晰问题清单在团队会定出改进优先级。"
                : "SQLによる定量把握と24名への定性調査を組み合わせ、「どこで離脱したか」だけでなく「なぜ権限付与を躊躇したか」まで特定し、チーム改善へ繋げました。"}
            </div>
          </div>
        </div>

        {/* 3 Execution Pillars */}
        <div className="grid gap-5 md:grid-cols-3">
          {SHIP_CASE.pillars.map((p) => (
            <div
              key={p.code}
              className="border p-6"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--card)",
              }}
            >
              <div className="flex items-center justify-between font-mono text-xs">
                <span style={{ color: "var(--accent)" }}>WORK {p.code}</span>
                <span className="font-semibold">{p.metric}</span>
              </div>
              <h3 className="mt-3 font-serif text-lg font-semibold">
                {p.title[lang]}
              </h3>
              <p
                className="mt-2.5 text-[13px] leading-relaxed"
                style={{ color: "var(--muted)" }}
              >
                {p.desc[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
