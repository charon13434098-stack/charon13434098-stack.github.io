"use client";

import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from "react";
import { flushSync } from "react-dom";
import type { Lang, SectorPostItem } from "@/data/portfolio";
import { soundEngine } from "@/lib/sound";

export type ThemeMode = "dark" | "light";

export type DrawerState =
  | null
  | { type: "post"; item: SectorPostItem }
  | { type: "quickview" };

interface CursorState {
  label: string;
  active: boolean;
}

interface ArchiveContextValue {
  theme: ThemeMode;
  toggleTheme: (origin?: { x: number; y: number }) => void;
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  drawer: DrawerState;
  setDrawer: (next: DrawerState) => void;
  cmdOpen: boolean;
  setCmdOpen: React.Dispatch<React.SetStateAction<boolean>>;
  cursor: CursorState;
  setCursorHint: (labelZh: string, labelJp?: string) => void;
  clearCursorHint: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  copyEmail: () => void;
}

const ArchiveContext = createContext<ArchiveContextValue | null>(null);

export function ArchiveProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [lang, setLangState] = useState<Lang>("zh");
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [drawer, setDrawer] = useState<DrawerState>(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cursor, setCursor] = useState<CursorState>({ label: "", active: false });
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "ja";
  }, [lang]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        soundEngine.playStampClick();
        setCmdOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        if (cmdOpen) setCmdOpen(false);
        else if (drawer) setDrawer(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cmdOpen, drawer]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  const copyEmail = useCallback(() => {
    const email = "charon13434098@outlook.com";
    soundEngine.playBrassChime();
    const okMsg =
      lang === "zh"
        ? `已复制邮箱：${email}`
        : `メールアドレスをコピーしました：${email}`;

    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(email)
        .then(() => showToast(okMsg))
        .catch(() => showToast(okMsg));
    } else {
      showToast(okMsg);
    }
  }, [lang, showToast]);

  const toggleTheme = useCallback(
    (origin?: { x: number; y: number }) => {
      const next: ThemeMode = theme === "dark" ? "light" : "dark";
      soundEngine.playThemeShift(next);

      const x =
        origin?.x ?? (typeof window !== "undefined" ? window.innerWidth - 80 : 0);
      const y = origin?.y ?? 32;
      const endRadius =
        typeof window !== "undefined"
          ? Math.hypot(
              Math.max(x, window.innerWidth - x),
              Math.max(y, window.innerHeight - y)
            )
          : 1500;

      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void> };
      };

      if (doc.startViewTransition) {
        const transition = doc.startViewTransition(() => {
          document.documentElement.setAttribute("data-theme", next);
          flushSync(() => setTheme(next));
        });
        transition.ready
          .then(() => {
            document.documentElement.animate(
              {
                clipPath: [
                  `circle(0px at ${x}px ${y}px)`,
                  `circle(${endRadius}px at ${x}px ${y}px)`,
                ],
              },
              {
                duration: 480,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                pseudoElement: "::view-transition-new(root)",
              }
            );
          })
          .catch(() => {});
      } else {
        setTheme(next);
      }
    },
    [theme]
  );

  const setLang = useCallback((next: Lang) => {
    soundEngine.playStampClick();
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    soundEngine.playStampClick();
    setLangState((prev) => (prev === "zh" ? "jp" : "zh"));
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      return next;
    });
  }, []);

  const setCursorHint = useCallback(
    (labelZh: string, labelJp?: string) => {
      setCursor({
        label: lang === "zh" ? labelZh : labelJp || labelZh,
        active: true,
      });
    },
    [lang]
  );

  const clearCursorHint = useCallback(() => {
    setCursor({ label: "", active: false });
  }, []);

  return (
    <ArchiveContext.Provider
      value={{
        theme,
        toggleTheme,
        lang,
        setLang,
        toggleLang,
        soundEnabled,
        toggleSound,
        drawer,
        setDrawer,
        cmdOpen,
        setCmdOpen,
        cursor,
        setCursorHint,
        clearCursorHint,
        toastMessage,
        showToast,
        copyEmail,
      }}
    >
      {children}
    </ArchiveContext.Provider>
  );
}

export function useArchive() {
  const ctx = useContext(ArchiveContext);
  if (!ctx) throw new Error("useArchive must be used inside ArchiveProvider");
  return ctx;
}
