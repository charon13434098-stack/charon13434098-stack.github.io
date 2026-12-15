"use client";

import React, { useState } from "react";
import { useArchive } from "@/context/ArchiveContext";
import { WORKFLOW_TOOLS } from "@/data/portfolio";
import { soundEngine } from "@/lib/sound";

type FlowMode = "all" | "reels" | "ship" | "product" | "archive";

const CATEGORIES = [
  { id: "ops" as const, code: "01", zh: "社媒运营与排期", jp: "SNS運用・分析" },
  { id: "creative" as const, code: "02", zh: "视觉与视频制作", jp: "画像・動画制作" },
  { id: "data" as const, code: "03", zh: "数据分析与制图", jp: "データ分析・地図" },
  { id: "build" as const, code: "04", zh: "效率工具与建站", jp: "実装・自動化" },
];

export default function WorkflowSection() {
  const { lang } = useArchive();
  const [flow, setFlow] = useState<FlowMode>("all");

  return (
    <section
      id="workflow"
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
              SKILLS 06
            </span>
          </div>
          <div>
            <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              {lang === "zh" ? "实操工具与技能矩阵" : "実務ツール・スキル一覧"}
            </h2>
            <p
              className="mt-2.5 max-w-3xl text-sm leading-relaxed sm:text-[15px]"
              style={{ color: "var(--muted)" }}
            >
              {lang === "zh"
                ? "按具体经历筛选，直接看到每个项目用到了哪些工具。"
                : "プロジェクトごとに切り替えて、実際に使ったツールを確認できます。"}
            </p>
          </div>
          <div className="font-mono text-xs tracking-[0.14em] opacity-65 lg:text-right">
            ZH · JP · EN
          </div>
        </div>

        <div className="mb-7 flex flex-wrap gap-2">
          {[
            { id: "all" as const, zh: "全部", jp: "すべて" },
            { id: "reels" as const, zh: "UNDONE Lab · 社媒运营", jp: "UNDONE Lab · SNS" },
            { id: "ship" as const, zh: "Ship · 访谈与漏斗分析", jp: "Ship · 調査・分析" },
            { id: "product" as const, zh: "椰壳碗 · 独立建站", jp: "椰壳碗 · 公開運用" },
            { id: "archive" as const, zh: "吐鲁番文书整理", jp: "古文書整理" },
          ].map((b) => {
            const isActive = flow === b.id;
            return (
              <button
                key={b.id}
                onClick={() => {
                  soundEngine.playStampClick();
                  setFlow(b.id);
                }}
                className="border px-4 py-2 font-mono text-xs transition-all"
                style={{
                  borderColor: isActive ? "var(--accent)" : "var(--border)",
                  backgroundColor: isActive ? "var(--accent)" : "var(--card)",
                  color: isActive ? "var(--bg)" : "var(--fg)",
                }}
              >
                {lang === "zh" ? b.zh : b.jp}
              </button>
            );
          })}
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="flex flex-col border p-5"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--card)",
              }}
            >
              <div
                className="mb-4 border-b pb-3"
                style={{ borderColor: "var(--border)" }}
              >
                <div
                  className="font-mono text-[10px] tracking-[0.2em]"
                  style={{ color: "var(--accent)" }}
                >
                  {cat.code}
                </div>
                <div className="mt-1 text-sm font-semibold">
                  {lang === "zh" ? cat.zh : cat.jp}
                </div>
              </div>

              <div className="space-y-2.5">
                {WORKFLOW_TOOLS.filter((t) => t.category === cat.id).map(
                  (tool) => {
                    const isMatch = flow === "all" || tool.flows.includes(flow);
                    const isLit = flow !== "all" && tool.flows.includes(flow);
                    return (
                      <div
                        key={tool.id}
                        className="border p-3 transition-all duration-300"
                        style={{
                          borderColor: isLit
                            ? "var(--accent)"
                            : "var(--border)",
                          backgroundColor: isLit
                            ? "var(--accent-soft)"
                            : "var(--band-elevated)",
                          opacity: isMatch ? 1 : 0.28,
                        }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[13.5px] font-semibold">
                            {tool.name}
                          </span>
                          <span className="font-mono text-[9.5px] tracking-[0.1em] opacity-55">
                            {tool.tag}
                          </span>
                        </div>
                        <p
                          className="mt-1 text-[11.5px] leading-relaxed"
                          style={{ color: "var(--muted)" }}
                        >
                          {tool.role[lang]}
                        </p>
                      </div>
                    );
                  }
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
