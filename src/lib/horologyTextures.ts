"use client";

import * as THREE from "three";

const BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
const ROMAN = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];

export interface PBRTextureSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  dispose: () => void;
}

/**
 * Theme-agnostic, bright-calibrated 2048x256 cylindrical watchmaker Vernier texture.
 * Built ONCE on mount so Dark <-> Light switching has ZERO main-thread stutter!
 */
export function createEngravedBrassBandTextures(
  variant: "platinum" | "champagne" | "gunmetal" = "platinum"
): PBRTextureSet {
  const W = 2048;
  const H = 256;

  const albedoC = document.createElement("canvas");
  albedoC.width = W;
  albedoC.height = H;
  const aCtx = albedoC.getContext("2d")!;

  const bumpC = document.createElement("canvas");
  bumpC.width = W;
  bumpC.height = H;
  const bCtx = bumpC.getContext("2d")!;

  const roughC = document.createElement("canvas");
  roughC.width = W;
  roughC.height = H;
  const rCtx = roughC.getContext("2d")!;

  const palette = {
    platinum: { base: "#DCE0E7", rim: "#F5F7FA", groove: "#181C24" },
    champagne: { base: "#E7D5B5", rim: "#F8ECDA", groove: "#241D14" },
    gunmetal: { base: "#323844", rim: "#B5BCC6", groove: "#EAD6B0" },
  }[variant];

  aCtx.fillStyle = palette.base;
  aCtx.fillRect(0, 0, W, H);
  bCtx.fillStyle = "#888888";
  bCtx.fillRect(0, 0, W, H);
  rCtx.fillStyle = "#484848";
  rCtx.fillRect(0, 0, W, H);

  for (let i = 0; i < 520; i++) {
    const y = Math.random() * H;
    const a = 0.02 + Math.random() * 0.04;
    const bright = Math.random() > 0.5;
    aCtx.fillStyle = bright ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`;
    aCtx.fillRect(0, y, W, 1);
  }

  const rail = 22;
  aCtx.fillStyle = palette.rim;
  aCtx.fillRect(0, 0, W, rail);
  aCtx.fillRect(0, H - rail, W, rail);
  bCtx.fillStyle = "#E5E5E5";
  bCtx.fillRect(0, 0, W, rail);
  bCtx.fillRect(0, H - rail, W, rail);
  rCtx.fillStyle = "#202020";
  rCtx.fillRect(0, 0, W, rail);
  rCtx.fillRect(0, H - rail, W, rail);

  [26, 34, H - 36, H - 28].forEach((y) => {
    aCtx.fillStyle = palette.groove;
    aCtx.fillRect(0, y, W, 2);
    bCtx.fillStyle = "#141414";
    bCtx.fillRect(0, y, W, 2);
    rCtx.fillStyle = "#C8C8C8";
    rCtx.fillRect(0, y, W, 2);
  });

  const ticks = 360;
  for (let i = 0; i < ticks; i++) {
    const x = (i / ticks) * W;
    const isMajor = i % 30 === 0;
    const isMid = i % 5 === 0;
    const len = isMajor ? 50 : isMid ? 28 : 13;
    const w = isMajor ? 2.6 : isMid ? 1.5 : 0.9;

    aCtx.fillStyle = palette.groove;
    aCtx.fillRect(x - w / 2, 38, w, len);
    aCtx.fillRect(x - w / 2, H - 38 - len, w, len);

    bCtx.fillStyle = "#101010";
    bCtx.fillRect(x - w / 2, 38, w, len);
    bCtx.fillRect(x - w / 2, H - 38 - len, w, len);

    if (isMajor) {
      const idx = Math.floor(i / 30);
      const glyph = variant === "gunmetal" ? BRANCHES[idx] : ROMAN[idx];
      const deg = `${String(i).padStart(3, "0")}°`;
      const cx = x + W / 24;

      [
        { ctx: aCtx, col: palette.groove },
        { ctx: bCtx, col: "#121212" },
      ].forEach(({ ctx, col }) => {
        ctx.fillStyle = col;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font =
          variant === "gunmetal"
            ? "500 44px 'Noto Serif SC', Georgia, serif"
            : "500 38px Georgia, serif";
        ctx.fillText(glyph, cx, H / 2 - 2);

        ctx.font = "500 18px ui-monospace, SFMono-Regular, monospace";
        ctx.fillText(deg, x + 32, H / 2);
      });
    }
  }

  const mk = (c: HTMLCanvasElement, isColor: boolean) => {
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.anisotropy = 16;
    if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };

  const map = mk(albedoC, true);
  const bumpMap = mk(bumpC, false);
  const roughnessMap = mk(roughC, false);

  return {
    map,
    bumpMap,
    roughnessMap,
    dispose: () => {
      map.dispose();
      bumpMap.dispose();
      roughnessMap.dispose();
    },
  };
}

/**
 * Theme-agnostic 2048x2048 radial watchmaker bezel texture (built ONCE).
 */
export function createRadialAnnularDialTexture(
  mode: "degrees" | "branches" = "degrees",
  metal: "platinum" | "champagne" = "platinum"
): PBRTextureSet {
  const S = 2048;
  const cx = S / 2;
  const cy = S / 2;

  const albedoC = document.createElement("canvas");
  albedoC.width = S;
  albedoC.height = S;
  const aCtx = albedoC.getContext("2d")!;

  const bumpC = document.createElement("canvas");
  bumpC.width = S;
  bumpC.height = S;
  const bCtx = bumpC.getContext("2d")!;

  const roughC = document.createElement("canvas");
  roughC.width = S;
  roughC.height = S;
  const rCtx = roughC.getContext("2d")!;

  const base = metal === "platinum" ? "#E2E5EB" : "#EAD9BA";
  const ink = metal === "platinum" ? "#161920" : "#221B12";

  aCtx.fillStyle = base;
  aCtx.fillRect(0, 0, S, S);
  bCtx.fillStyle = "#888888";
  bCtx.fillRect(0, 0, S, S);
  rCtx.fillStyle = "#444444";
  rCtx.fillRect(0, 0, S, S);

  // Fine concentric guilloché turning
  for (let r = 740; r < 1020; r += 3) {
    const a = 0.018 + Math.random() * 0.03;
    aCtx.strokeStyle = Math.random() > 0.5 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`;
    aCtx.lineWidth = 1.5;
    aCtx.beginPath();
    aCtx.arc(cx, cy, r, 0, Math.PI * 2);
    aCtx.stroke();
  }

  [850, 862, 996, 1008].forEach((r) => {
    [
      { ctx: aCtx, col: ink, w: 2.2 },
      { ctx: bCtx, col: "#141414", w: 2.4 },
      { ctx: rCtx, col: "#C6C6C6", w: 2.4 },
    ].forEach(({ ctx, col, w }) => {
      ctx.strokeStyle = col;
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    });
  });

  for (let i = 0; i < 360; i++) {
    const ang = (i / 360) * Math.PI * 2 - Math.PI / 2;
    const isMajor = i % 10 === 0;
    const isMid = i % 5 === 0;
    const rIn = 866;
    const rOut = isMajor ? 920 : isMid ? 900 : 884;
    const lw = isMajor ? 3.0 : isMid ? 1.8 : 1.0;

    [
      { ctx: aCtx, col: ink },
      { ctx: bCtx, col: "#101010" },
      { ctx: rCtx, col: "#D0D0D0" },
    ].forEach(({ ctx, col }) => {
      ctx.strokeStyle = col;
      ctx.lineWidth = lw;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
      ctx.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
      ctx.stroke();
    });

    if (mode === "degrees" && i % 15 === 0) {
      const rTxt = 956;
      const label = `${String(i).padStart(3, "0")}°`;
      [
        { ctx: aCtx, col: ink },
        { ctx: bCtx, col: "#141414" },
      ].forEach(({ ctx, col }) => {
        ctx.save();
        ctx.translate(cx + Math.cos(ang) * rTxt, cy + Math.sin(ang) * rTxt);
        ctx.rotate(ang + Math.PI / 2);
        ctx.fillStyle = col;
        ctx.font = "500 28px ui-monospace, SFMono-Regular, monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, 0, 0);
        ctx.restore();
      });
    }

    if (mode === "branches" && i % 30 === 0) {
      const idx = Math.floor(i / 30) % 12;
      const rTxt = 950;
      [
        { ctx: aCtx, col: ink },
        { ctx: bCtx, col: "#141414" },
      ].forEach(({ ctx, col }) => {
        ctx.save();
        ctx.translate(cx + Math.cos(ang) * rTxt, cy + Math.sin(ang) * rTxt);
        ctx.rotate(ang + Math.PI / 2);
        ctx.fillStyle = col;
        ctx.font = "500 46px 'Noto Serif SC', Georgia, serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(BRANCHES[idx], 0, 0);
        ctx.restore();
      });
    }
  }

  const mk = (c: HTMLCanvasElement, isColor: boolean) => {
    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 16;
    if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };

  const map = mk(albedoC, true);
  const bumpMap = mk(bumpC, false);
  const roughnessMap = mk(roughC, false);

  return {
    map,
    bumpMap,
    roughnessMap,
    dispose: () => {
      map.dispose();
      bumpMap.dispose();
      roughnessMap.dispose();
    },
  };
}

/**
 * Theme-agnostic 2048x1024 Obsidian & Hairline Champagne Celestial Star Atlas (built ONCE).
 */
export function createCelestialGlobeTextures() {
  const W = 2048;
  const H = 1024;

  const albedoC = document.createElement("canvas");
  albedoC.width = W;
  albedoC.height = H;
  const aCtx = albedoC.getContext("2d")!;

  const emissiveC = document.createElement("canvas");
  emissiveC.width = W;
  emissiveC.height = H;
  const eCtx = emissiveC.getContext("2d")!;

  const roughC = document.createElement("canvas");
  roughC.width = W;
  roughC.height = H;
  const rCtx = roughC.getContext("2d")!;

  aCtx.fillStyle = "#12151C";
  aCtx.fillRect(0, 0, W, H);
  eCtx.fillStyle = "#000000";
  eCtx.fillRect(0, 0, W, H);
  rCtx.fillStyle = "#3E3E3E";
  rCtx.fillRect(0, 0, W, H);

  [
    { ctx: aCtx, col: "rgba(232, 226, 214, 0.28)", w: 1.2 },
    { ctx: eCtx, col: "rgba(190, 175, 148, 0.14)", w: 1.0 },
  ].forEach(({ ctx, col, w }) => {
    ctx.strokeStyle = col;
    ctx.lineWidth = w;
    for (let lon = 0; lon < 36; lon++) {
      const x = (lon / 36) * W;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let lat = 1; lat < 18; lat++) {
      const y = (lat / 18) * H;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
  });

  [
    { ctx: aCtx, col: "#F0DFC0", w: 2.2 },
    { ctx: eCtx, col: "#DEC69A", w: 2.2 },
  ].forEach(({ ctx, col, w }) => {
    ctx.strokeStyle = col;
    ctx.lineWidth = w;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 4) {
      const y = H / 2 + Math.sin((x / W) * Math.PI * 2) * (H * 0.23);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  });

  let seed = 1587;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 420; i++) {
    const sx = rand() * W;
    const sy = 40 + rand() * (H - 80);
    const r = 0.7 + rand() * 1.3;
    aCtx.fillStyle = "rgba(245, 240, 232, 0.62)";
    aCtx.beginPath();
    aCtx.arc(sx, sy, r, 0, Math.PI * 2);
    aCtx.fill();
    eCtx.fillStyle = "rgba(225, 215, 195, 0.5)";
    eCtx.beginPath();
    eCtx.arc(sx, sy, r, 0, Math.PI * 2);
    eCtx.fill();
  }

  for (let c = 0; c < 22; c++) {
    const cx = 80 + rand() * (W - 160);
    const cy = 110 + rand() * (H - 220);
    const pts: [number, number][] = [];
    const n = 4 + Math.floor(rand() * 4);
    for (let j = 0; j < n; j++) {
      pts.push([cx + (rand() - 0.5) * 180, cy + (rand() - 0.5) * 120]);
    }
    aCtx.strokeStyle = "rgba(240, 230, 206, 0.55)";
    aCtx.lineWidth = 1.2;
    eCtx.strokeStyle = "rgba(222, 204, 166, 0.45)";
    eCtx.lineWidth = 1.2;
    aCtx.beginPath();
    eCtx.beginPath();
    pts.forEach(([px, py], idx) => {
      if (idx === 0) {
        aCtx.moveTo(px, py);
        eCtx.moveTo(px, py);
      } else {
        aCtx.lineTo(px, py);
        eCtx.lineTo(px, py);
      }
    });
    aCtx.stroke();
    eCtx.stroke();

    pts.forEach(([px, py]) => {
      const r = 2.4 + rand() * 2.8;
      aCtx.fillStyle = "#FFFFFF";
      aCtx.beginPath();
      aCtx.arc(px, py, r, 0, Math.PI * 2);
      aCtx.fill();

      eCtx.fillStyle = "#F5E6CA";
      eCtx.beginPath();
      eCtx.arc(px, py, r * 1.15, 0, Math.PI * 2);
      eCtx.fill();

      if (r > 4.2) {
        aCtx.strokeStyle = "rgba(240, 226, 196, 0.6)";
        aCtx.lineWidth = 1;
        aCtx.beginPath();
        aCtx.arc(px, py, r * 2.5, 0, Math.PI * 2);
        aCtx.stroke();
      }
    });
  }

  const map = new THREE.CanvasTexture(albedoC);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 16;

  const emissiveMap = new THREE.CanvasTexture(emissiveC);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;

  const roughnessMap = new THREE.CanvasTexture(roughC);

  return {
    map,
    emissiveMap,
    roughnessMap,
    dispose: () => {
      map.dispose();
      emissiveMap.dispose();
      roughnessMap.dispose();
    },
  };
}
