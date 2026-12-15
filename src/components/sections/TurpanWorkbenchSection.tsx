"use client";

import React, { useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { useArchive } from "@/context/ArchiveContext";
import { TURPAN_WORKBENCH } from "@/data/portfolio";
import { soundEngine } from "@/lib/sound";

export default function TurpanWorkbenchSection() {
  const { lang, showToast, setCursorHint, clearCursorHint } = useArchive();
  const [calibrated, setCalibrated] = useState(false);

  const toggleCalibrate = () => {
    const next = !calibrated;
    setCalibrated(next);
    if (next) {
      soundEngine.playBrassChime();
      showToast(
        lang === "zh"
          ? "人工复核完成：规则已更新"
          : "校正完了：抽出ルールを更新しました"
      );
    } else {
      soundEngine.playStampClick();
    }
  };

  return (
    <section
      id="turpan-ai"
      className="relative border-t py-20 sm:py-28"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--band-bg)",
      }}
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10">
        <div className="mb-10 grid gap-6 lg:grid-cols-[120px_1fr_auto] lg:items-end">
          <div>
            <span
              className="inline-block border-b-2 pb-1.5 font-mono text-xs font-medium tracking-[0.24em]"
              style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
            >
              PROJECT 05
            </span>
          </div>
          <div>
            <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              {TURPAN_WORKBENCH.title[lang]}
            </h2>
            <p
              className="mt-2.5 max-w-3xl text-sm leading-relaxed sm:text-[15px]"
              style={{ color: "var(--muted)" }}
            >
              {TURPAN_WORKBENCH.subtitle[lang]}
            </p>
          </div>
          <div className="font-mono text-xs tracking-[0.14em] lg:text-right">
            <div style={{ color: "var(--accent)" }}>1,000+ MANUSCRIPTS</div>
            <div className="mt-1 opacity-60">TESTING · RESEARCH FLOW</div>
          </div>
        </div>

        {/* 4 Visual Progress Meters */}
        <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TURPAN_WORKBENCH.stats.map((st, idx) => (
            <div
              key={idx}
              className="border p-5"
              style={{
                borderColor: "var(--border-strong)",
                backgroundColor: "var(--card)",
              }}
            >
              <div className="flex items-baseline justify-between">
                <span
                  className="font-mono text-2xl font-semibold sm:text-3xl"
                  style={{ color: idx % 2 === 1 ? "var(--accent)" : "var(--fg)" }}
                >
                  {st.value}
                </span>
                <span className="font-mono text-[10px] opacity-50">0{idx + 1}</span>
              </div>
              <div className="mt-1.5 text-xs sm:text-[13px]" style={{ color: "var(--muted)" }}>
                {st.label[lang]}
              </div>
              <div
                className="mt-3.5 h-1.5 w-full overflow-hidden"
                style={{ backgroundColor: "var(--surface)" }}
              >
                <div
                  className="h-full"
                  style={{
                    width: `${st.pct}%`,
                    backgroundColor: "var(--accent)",
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Turpan Calibration Lightbox */}
        <div
          className="overflow-hidden border"
          style={{
            borderColor: "var(--border-strong)",
            backgroundColor: "var(--card)",
            boxShadow: "var(--paper-shadow)",
          }}
        >
          <div className="grid lg:grid-cols-[0.92fr_1.18fr]">
            <div
              className="flex flex-col justify-between gap-5 border-b p-6 sm:p-8 lg:border-b-0 lg:border-r"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--band-bg)",
              }}
            >
              <div>
                <div className="mb-3 flex items-center justify-between font-mono text-[10.5px] tracking-[0.16em] uppercase opacity-65">
                  <span>{lang === "zh" ? "原文对照与异体字校验" : "原本対照・異体字検証"}</span>
                  <span>OCR ~90%</span>
                </div>

                <div
                  className="relative rounded-sm border px-5 py-7"
                  style={{
                    backgroundColor: "#e6dac1",
                    borderColor: "rgba(116, 86, 44, 0.45)",
                    boxShadow: "inset 0 0 36px rgba(98, 69, 28, 0.22)",
                    color: "#281e12",
                  }}
                >
                  <div
                    className="mx-auto flex min-h-[180px] items-center justify-center font-serif text-[19px] tracking-[0.24em]"
                    style={{
                      writingMode: "vertical-rl",
                      textOrientation: "upright",
                      lineHeight: 2.25,
                    }}
                  >
                    <div>
                      <span className="rounded-xs border border-emerald-700/50 bg-emerald-700/15 px-0.5">
                        延昌
                      </span>
                      三十一年辛亥岁
                    </div>
                    <div>
                      高昌
                      <button
                        type="button"
                        onClick={toggleCalibrate}
                        onMouseEnter={() =>
                          setCursorHint("点击校勘此字", "クリックで校正")
                        }
                        onMouseLeave={clearCursorHint}
                        className="mx-0.5 inline-block rounded-xs px-0.5 font-bold transition-all"
                        style={{
                          border: calibrated
                            ? "1.5px solid #15803d"
                            : "1.5px dashed #b91c1c",
                          backgroundColor: calibrated
                            ? "rgba(21, 128, 61, 0.22)"
                            : "rgba(185, 28, 28, 0.2)",
                          color: calibrated ? "#14532d" : "#7f1d1d",
                        }}
                      >
                        {calibrated ? "官" : "𠂤?"}
                      </button>
                      租田契约残卷
                    </div>
                    <div>
                      <span className="rounded-xs border border-emerald-700/50 bg-emerald-700/15 px-0.5">
                        白银钱
                      </span>
                      拾文 · 见人署押
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
                {lang === "zh"
                  ? "点击标红异体字，可模拟抽样 1/5 人工复核并回写提取口径的过程。"
                  : "赤枠の文字をクリックすると、約20%の人手校正から抽出ルールを更新する流れを体験できます。"}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 p-6 sm:p-8">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-[13px]">
                  <thead>
                    <tr className="border-b font-mono text-[10.5px] uppercase opacity-55" style={{ borderColor: "var(--border)" }}>
                      <th className="py-2.5 pr-4">FIELD</th>
                      <th className="py-2.5 pr-4">{lang === "zh" ? "结构化输出" : "抽出結果"}</th>
                      <th className="py-2.5 text-right">{lang === "zh" ? "核验" : "検証"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y" style={{ borderColor: "var(--border)" }}>
                    <tr style={{ borderColor: "var(--border)" }}>
                      <td className="py-2.5 pr-4 font-mono text-xs opacity-70">time_era</td>
                      <td className="py-2.5 pr-4">延昌三十一年（辛亥）</td>
                      <td className="py-2.5 text-right font-mono text-[11px] text-emerald-500">PASS</td>
                    </tr>
                    <tr style={{ borderColor: "var(--border)" }}>
                      <td className="py-2.5 pr-4 font-mono text-xs opacity-70">location</td>
                      <td className="py-2.5 pr-4">{lang === "zh" ? "高昌（吐鲁番）" : "高昌（吐魯番）"}</td>
                      <td className="py-2.5 text-right font-mono text-[11px] text-emerald-500">PASS</td>
                    </tr>
                    <tr style={{ borderColor: "var(--border)" }}>
                      <td className="py-2.5 pr-4 font-mono text-xs opacity-70">entity_role</td>
                      <td
                        className="py-2.5 pr-4 font-medium"
                        style={{ color: calibrated ? "#22c55e" : "var(--accent)" }}
                      >
                        {calibrated
                          ? lang === "zh"
                            ? "高昌官府（已人工确认并更新规则）"
                            : "高昌官府（人手確認済・ルール更新）"
                          : lang === "zh"
                            ? "高昌「𠂤?」（待人工复核）"
                            : "高昌「𠂤?」（要確認）"}
                      </td>
                      <td
                        className="py-2.5 text-right font-mono text-[11px] font-semibold"
                        style={{ color: calibrated ? "#22c55e" : "var(--accent)" }}
                      >
                        {calibrated ? "VERIFIED" : "REVIEW"}
                      </td>
                    </tr>
                    <tr style={{ borderColor: "var(--border)" }}>
                      <td className="py-2.5 pr-4 font-mono text-xs opacity-70">modules</td>
                      <td className="py-2.5 pr-4">
                        {lang === "zh"
                          ? "OCR · 地点结构化 · 史料卡片 · 地图 · 时间轴 · RAG"
                          : "OCR · 地名構造化 · 史料カード · 地図 · 年表 · RAG"}
                      </td>
                      <td className="py-2.5 text-right font-mono text-[11px] opacity-65">SPEC</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div
                className="flex flex-wrap items-center justify-between gap-4 border p-4"
                style={{
                  borderColor: calibrated ? "#22c55e" : "var(--accent)",
                  backgroundColor: calibrated
                    ? "rgba(34, 197, 94, 0.08)"
                    : "var(--accent-soft)",
                }}
              >
                <div className="min-w-[200px] flex-1 text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
                  {calibrated
                    ? lang === "zh"
                      ? "已把人工确认结果回写至规则，约 200 条结构化记录通过测试。"
                      : "人手確認結果をルールへ反映済。約200件の構造化レコードがテストを通過。"
                    : lang === "zh"
                      ? "先跑通识别与结构化，再用五分之一人工复核样本修正规则。"
                      : "まず全工程を通し、約20%の人手校正で抽出精度を引き上げています。"}
                </div>

                <button
                  onClick={toggleCalibrate}
                  className="inline-flex items-center gap-2 border px-4 py-2 font-mono text-xs tracking-[0.12em] transition-all hover:opacity-90"
                  style={{
                    backgroundColor: calibrated ? "transparent" : "var(--accent)",
                    borderColor: calibrated ? "var(--border-strong)" : "var(--accent)",
                    color: calibrated ? "var(--fg)" : "var(--bg)",
                  }}
                >
                  {calibrated ? (
                    <>
                      <RotateCcw className="h-3.5 w-3.5" />
                      {lang === "zh" ? "重置" : "リセット"}
                    </>
                  ) : (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      {lang === "zh" ? "确认并更新规则" : "確認して反映"}
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
