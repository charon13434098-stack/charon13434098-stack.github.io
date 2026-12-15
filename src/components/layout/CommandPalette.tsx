"use client";

import React from "react";
import { Command } from "cmdk";
import {
  ArrowUpRight,
  Copy,
  FileText,
  Globe,
  Layers,
  Printer,
  Search,
  Sparkles,
  SunMoon,
} from "lucide-react";
import { useArchive } from "@/context/ArchiveContext";
import { CANDIDATE, SECTOR_ZERO } from "@/data/portfolio";
import { soundEngine } from "@/lib/sound";

export default function CommandPalette() {
  const {
    cmdOpen,
    setCmdOpen,
    lang,
    toggleLang,
    toggleTheme,
    setDrawer,
    copyEmail,
  } = useArchive();

  if (!cmdOpen) return null;

  const jumpTo = (id: string) => {
    soundEngine.playBrassChime();
    setCmdOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = (
      window as unknown as { __lenis?: { scrollTo: (t: HTMLElement) => void } }
    ).__lenis;
    if (lenis) lenis.scrollTo(el);
    else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className="no-print fixed inset-0 z-[100] flex items-start justify-center bg-black/65 px-4 pt-[14vh] backdrop-blur-md"
      onClick={() => setCmdOpen(false)}
    >
      <div
        className="w-full max-w-xl overflow-hidden border shadow-2xl"
        style={{
          backgroundColor: "var(--card)",
          borderColor: "var(--border-strong)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <Command label="Portfolio Command Palette">
          <div
            className="flex items-center gap-3 border-b px-4 py-3.5"
            style={{ borderColor: "var(--border)" }}
          >
            <Search className="h-4 w-4 opacity-50" />
            <Command.Input
              autoFocus
              placeholder={
                lang === "zh"
                  ? "跳转章节、查看代表帖、复制邮箱或切换语言…"
                  : "セクション移動、代表投稿を見る、メールコピー…"
              }
              className="w-full bg-transparent text-sm outline-none placeholder:opacity-50"
            />
            <span className="font-mono text-[10px] opacity-45">ESC</span>
          </div>

          <Command.List className="max-h-[58vh] overflow-y-auto p-2">
            <Command.Empty className="py-8 text-center text-xs opacity-60">
              {lang === "zh" ? "未找到匹配项" : "一致する項目がありません"}
            </Command.Empty>

            <Command.Group
              heading={lang === "zh" ? "章节导航" : "セクション"}
              className="px-2 py-1.5 font-mono text-[10px] tracking-[0.2em] uppercase opacity-55"
            >
              {[
                { id: "hero", zh: "00 · 3D 星盘首屏", jp: "00 · 3Dアストロラーベ" },
                { id: "resume", zh: "01 · 核心数据与可视化简历", jp: "01 · 成果と経歴マップ" },
                { id: "sector-zero", zh: "02 · UNDONE Lab (Sector Zero) 社媒增长", jp: "02 · Sector Zero SNS運用" },
                { id: "ship-pm", zh: "03 · Ship レスミー 访谈与 A/B 测试", jp: "03 · Ship 調査・A/Bテスト" },
                { id: "yeke-bowl", zh: "04 · 椰壳碗独立产品", jp: "04 · 椰壳碗" },
                { id: "turpan-ai", zh: "05 · 吐鲁番文书整理工作台", jp: "05 · 吐魯番古文書ワークベンチ" },
                { id: "workflow", zh: "06 · 实操工具与技能", jp: "06 · スキル・ツール" },
                { id: "profile", zh: "07 · 联系方式", jp: "07 · 連絡先" },
              ].map((sec) => (
                <Command.Item
                  key={sec.id}
                  onSelect={() => jumpTo(sec.id)}
                  className="mt-1 flex cursor-pointer items-center justify-between px-3 py-2.5 text-[13px] transition-colors aria-selected:bg-[var(--surface-hover)] aria-selected:text-[var(--accent)]"
                >
                  <span className="flex items-center gap-2.5">
                    <Layers className="h-3.5 w-3.5 opacity-60" />
                    {lang === "zh" ? sec.zh : sec.jp}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-45" />
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group
              heading={lang === "zh" ? "代表内容原图" : "代表投稿詳細"}
              className="mt-2 px-2 py-1.5 font-mono text-[10px] tracking-[0.2em] uppercase opacity-55"
            >
              {SECTOR_ZERO.posts.map((post) => (
                <Command.Item
                  key={post.id}
                  onSelect={() => {
                    soundEngine.playStampClick();
                    setCmdOpen(false);
                    setDrawer({ type: "post", item: post });
                  }}
                  className="mt-1 flex cursor-pointer items-center justify-between px-3 py-2.5 text-[13px] transition-colors aria-selected:bg-[var(--surface-hover)] aria-selected:text-[var(--accent)]"
                >
                  <span className="flex items-center gap-2.5">
                    <Sparkles className="h-3.5 w-3.5 opacity-60" />
                    {post.title[lang]}
                  </span>
                  <span className="font-mono text-[11px] opacity-65">
                    {post.metricPrimary[lang]}
                  </span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group
              heading={lang === "zh" ? "快捷操作" : "クイック操作"}
              className="mt-2 px-2 py-1.5 font-mono text-[10px] tracking-[0.2em] uppercase opacity-55"
            >
              <Command.Item
                onSelect={() => {
                  setCmdOpen(false);
                  setDrawer({ type: "quickview" });
                }}
                className="mt-1 flex cursor-pointer items-center justify-between px-3 py-2.5 text-[13px] transition-colors aria-selected:bg-[var(--surface-hover)] aria-selected:text-[var(--accent)]"
              >
                <span className="flex items-center gap-2.5">
                  <FileText className="h-3.5 w-3.5 opacity-60" />
                  {lang === "zh" ? "打开一页简历卡" : "1ページ経歴カード"}
                </span>
              </Command.Item>

              <Command.Item
                onSelect={() => {
                  setCmdOpen(false);
                  copyEmail();
                }}
                className="mt-1 flex cursor-pointer items-center justify-between px-3 py-2.5 text-[13px] transition-colors aria-selected:bg-[var(--surface-hover)] aria-selected:text-[var(--accent)]"
              >
                <span className="flex items-center gap-2.5">
                  <Copy className="h-3.5 w-3.5 opacity-60" />
                  {lang === "zh"
                    ? `复制邮箱 (${CANDIDATE.email})`
                    : `メールコピー (${CANDIDATE.email})`}
                </span>
              </Command.Item>

              <Command.Item
                onSelect={() => {
                  setCmdOpen(false);
                  toggleLang();
                }}
                className="mt-1 flex cursor-pointer items-center justify-between px-3 py-2.5 text-[13px] transition-colors aria-selected:bg-[var(--surface-hover)] aria-selected:text-[var(--accent)]"
              >
                <span className="flex items-center gap-2.5">
                  <Globe className="h-3.5 w-3.5 opacity-60" />
                  {lang === "zh" ? "切换为 日本語" : "中国語へ切替"}
                </span>
              </Command.Item>

              <Command.Item
                onSelect={() => {
                  setCmdOpen(false);
                  toggleTheme();
                }}
                className="mt-1 flex cursor-pointer items-center justify-between px-3 py-2.5 text-[13px] transition-colors aria-selected:bg-[var(--surface-hover)] aria-selected:text-[var(--accent)]"
              >
                <span className="flex items-center gap-2.5">
                  <SunMoon className="h-3.5 w-3.5 opacity-60" />
                  {lang === "zh" ? "切换 暗黑 / 宣纸 主题" : "ダーク / ライト切替"}
                </span>
              </Command.Item>

              <Command.Item
                onSelect={() => {
                  setCmdOpen(false);
                  setTimeout(() => window.print(), 120);
                }}
                className="mt-1 flex cursor-pointer items-center justify-between px-3 py-2.5 text-[13px] transition-colors aria-selected:bg-[var(--surface-hover)] aria-selected:text-[var(--accent)]"
              >
                <span className="flex items-center gap-2.5">
                  <Printer className="h-3.5 w-3.5 opacity-60" />
                  {lang === "zh" ? "打印 / 导出 PDF" : "印刷 / PDF保存"}
                </span>
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
