"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArchiveProvider, useArchive } from "@/context/ArchiveContext";
import SmoothScroll from "@/components/layout/SmoothScroll";
import TopNav from "@/components/layout/TopNav";
import CustomCursor from "@/components/layout/CustomCursor";
import CommandPalette from "@/components/layout/CommandPalette";
import ArchiveDrawer from "@/components/layout/ArchiveDrawer";
import HeroSection from "@/components/sections/HeroSection";
import ResumeTimelineSection from "@/components/sections/ResumeTimelineSection";
import SectorZeroSection from "@/components/sections/SectorZeroSection";
import ShipProductSection from "@/components/sections/ShipProductSection";
import YekeBowlSection from "@/components/sections/YekeBowlSection";
import TurpanWorkbenchSection from "@/components/sections/TurpanWorkbenchSection";
import WorkflowSection from "@/components/sections/WorkflowSection";
import ProfileContactSection from "@/components/sections/ProfileContactSection";

gsap.registerPlugin(ScrollTrigger);

function ToastBanner() {
  const { toastMessage } = useArchive();
  if (!toastMessage) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print fixed bottom-6 right-6 z-[110] border px-4 py-2.5 font-mono text-xs tracking-[0.06em] shadow-2xl backdrop-blur-xl"
      style={{
        borderColor: "var(--accent)",
        backgroundColor: "var(--card)",
        color: "var(--accent)",
        animation: "panelFadeUp 0.22s ease-out",
      }}
    >
      {toastMessage}
    </div>
  );
}

function PortfolioMain() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reveals = gsap.utils.toArray<HTMLElement>(".archive-reveal");
      reveals.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0.15, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} className="relative min-h-screen">
      <SmoothScroll />
      <CustomCursor />
      <TopNav />
      <CommandPalette />
      <ArchiveDrawer />
      <ToastBanner />

      <main>
        <HeroSection />
        <div className="archive-reveal">
          <ResumeTimelineSection />
        </div>
        <div className="archive-reveal">
          <SectorZeroSection />
        </div>
        <div className="archive-reveal">
          <ShipProductSection />
        </div>
        <div className="archive-reveal">
          <YekeBowlSection />
        </div>
        <div className="archive-reveal">
          <TurpanWorkbenchSection />
        </div>
        <div className="archive-reveal">
          <WorkflowSection />
        </div>
        <div className="archive-reveal">
          <ProfileContactSection />
        </div>
      </main>
    </div>
  );
}

export default function ArchiveShell() {
  return (
    <ArchiveProvider>
      <PortfolioMain />
    </ArchiveProvider>
  );
}
