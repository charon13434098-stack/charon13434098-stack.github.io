"use client";

import React from "react";
import { ArrowUpRight, Copy, Mail, Phone, Printer } from "lucide-react";
import { useArchive } from "@/context/ArchiveContext";
import { CANDIDATE } from "@/data/portfolio";

export default function ProfileContactSection() {
  const { lang, copyEmail } = useArchive();

  return (
    <section
      id="profile"
      className="relative border-t py-20 sm:py-28"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--band-bg)",
      }}
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left: Clean Contact & Availability Details */}
          <div
            className="flex flex-col justify-between border p-6 sm:p-8"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--card)",
            }}
          >
            <div>
              <span
                className="inline-block border-b-2 pb-1.5 font-mono text-xs font-medium tracking-[0.24em]"
                style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
              >
                CONTACT 07
              </span>
              <h2 className="mt-4 font-serif text-3xl font-semibold">
                {lang === "zh" ? "基本信息与联系方式" : "基本情報・ご連絡先"}
              </h2>

              <div className="mt-6 divide-y" style={{ borderColor: "var(--border)" }}>
                <div className="flex flex-wrap items-baseline justify-between gap-2 py-3.5">
                  <span className="font-mono text-xs opacity-60">
                    {lang === "zh" ? "毕业与入职" : "修了・入社時期"}
                  </span>
                  <span className="text-sm font-medium">
                    {CANDIDATE.graduation[lang]}
                  </span>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 py-3.5" style={{ borderColor: "var(--border)" }}>
                  <span className="font-mono text-xs opacity-60">
                    {lang === "zh" ? "所在地" : "居住地"}
                  </span>
                  <span className="text-sm font-medium">
                    {CANDIDATE.location[lang]}
                  </span>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 py-3.5" style={{ borderColor: "var(--border)" }}>
                  <span className="font-mono text-xs opacity-60">
                    {lang === "zh" ? "工作语言" : "対応言語"}
                  </span>
                  <span className="text-sm font-medium">
                    {lang === "zh"
                      ? "中文母语 · 日语商务及学术沟通 · 英语日常沟通"
                      : "中国語（母語）・日本語（ビジネス/学術）・英語（日常）"}
                  </span>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 py-3.5" style={{ borderColor: "var(--border)" }}>
                  <span className="font-mono text-xs opacity-60">
                    {lang === "zh" ? "电话" : "電話"}
                  </span>
                  <span className="inline-flex flex-wrap items-center gap-3 font-mono text-xs">
                    <span className="inline-flex items-center gap-1">
                      <Phone className="h-3 w-3 opacity-60" />
                      {CANDIDATE.phoneCn} ({lang === "zh" ? "中国" : "CN"})
                    </span>
                    <span>{CANDIDATE.phoneJp} ({lang === "zh" ? "日本" : "JP"})</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t pt-5 font-mono text-xs" style={{ borderColor: "var(--border)" }}>
              <a
                href={CANDIDATE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border px-3.5 py-2 transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{ borderColor: "var(--border-strong)" }}
              >
                Instagram {CANDIDATE.instagramHandle}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={CANDIDATE.yekeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border px-3.5 py-2 transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{ borderColor: "var(--border-strong)" }}
              >
                {CANDIDATE.yekeDomain}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right: Direct Email Action Card */}
          <div
            className="flex flex-col justify-between border p-6 sm:p-8"
            style={{
              borderColor: "var(--accent)",
              backgroundColor: "var(--surface)",
              boxShadow: "var(--paper-shadow)",
            }}
          >
            <div>
              <div
                className="font-mono text-[11px] tracking-[0.22em] uppercase"
                style={{ color: "var(--accent)" }}
              >
                EMAIL
              </div>
              <h3 className="mt-3 font-serif text-2xl font-semibold leading-snug sm:text-3xl">
                {lang === "zh" ? "欢迎约聊面试" : "面談のご連絡はこちら"}
              </h3>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {lang === "zh"
                  ? "页面右上角可随时切换中文 / 日本語，也支持直接导出为 PDF 存档转发。"
                  : "画面右上で中国語・日本語の切替、およびPDF保存が可能です。"}
              </p>

              <div
                className="mt-6 border px-4 py-3.5 font-mono text-sm font-medium tracking-[0.04em] sm:text-base"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: "var(--bg)",
                  color: "var(--accent)",
                }}
              >
                {CANDIDATE.email}
              </div>
            </div>

            <div className="no-print mt-6 flex flex-wrap gap-3">
              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-2 border px-5 py-2.5 font-mono text-xs tracking-[0.14em] transition-all hover:opacity-90"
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
                href={`mailto:${CANDIDATE.email}?subject=%E9%9D%A2%E8%AF%95%E9%82%80%E8%AF%B7%20-%20%E9%AD%8F%E5%BF%83%E6%80%A1`}
                className="inline-flex items-center gap-2 border px-5 py-2.5 font-mono text-xs tracking-[0.14em] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{ borderColor: "var(--border-strong)" }}
              >
                <Mail className="h-3.5 w-3.5" />
                {lang === "zh" ? "发送邮件" : "メール送信"}
              </a>

              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 border px-4 py-2.5 font-mono text-xs tracking-[0.14em] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{ borderColor: "var(--border-strong)" }}
              >
                <Printer className="h-3.5 w-3.5" />
                {lang === "zh" ? "导出 PDF" : "PDF保存"}
              </button>
            </div>
          </div>
        </div>

        <footer
          className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t pt-6 font-mono text-[11px] tracking-[0.12em] opacity-60"
          style={{ borderColor: "var(--border)" }}
        >
          <span>© 2026–2027 WEI XINYI (魏心怡)</span>
          <span>TOKYO · SHENZHEN</span>
        </footer>
      </div>
    </section>
  );
}
