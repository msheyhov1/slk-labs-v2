"use client";

import { useEffect, useRef, type CSSProperties, type RefObject } from "react";
import type { Density } from "@/lib/theme";

/* ============================================================
   ConstellationCanvas — «живая сеть» в герое (механика).
   Узлы дрейфуют, тонко связываются, тянутся к курсору амбер-нитью,
   горячие узлы пульсируют со свечением; живой счётчик «СВЯЗЕЙ».

   Два режима:
     • nocturne — угольки поднимаются вверх «к свету», нити кремовые,
       курсор зажигает акцентные связи, счётчик = связи с курсором.
     • light    — нейтральный дрейф, нити костяные, зелёные узлы,
       счётчик = межузловые связи.

   Перф-бюджет: clearRect + однопроходный рендер, dpr≤2, rAF.
   reduced-motion → один статичный кадр.
   ============================================================ */

type Props = {
  mode: "nocturne" | "light";
  accentHex: string; // цвет курсор-нитей и свечения узлов
  density: Density;
  readoutRef?: RefObject<HTMLElement | null>;
  className?: string;
  style?: CSSProperties;
};

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  hot: boolean;
  ph: number;
  r: number;
};

function hexToRgb(hex: string) {
  const m = hex.replace("#", "");
  return {
    r: parseInt(m.slice(0, 2), 16),
    g: parseInt(m.slice(2, 4), 16),
    b: parseInt(m.slice(4, 6), 16),
  };
}

export function ConstellationCanvas({
  mode,
  accentHex,
  density,
  readoutRef,
  className,
  style,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const noc = mode === "nocturne";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const cfg = noc
      ? {
          divisor: { sparse: 26000, standard: 18000, dense: 12000 },
          maxDist: 122,
          pointerR: 156,
          vxAmp: 0.16,
          hotProb: 0.22,
          line: "236,230,216",
          lineA: 0.05,
          dim: "236,230,216",
          dimA: 0.4,
          pointerA: 0.55,
          shadowNear: 16,
          shadowFar: 10,
        }
      : {
          divisor: { sparse: 22000, standard: 14000, dense: 9000 },
          maxDist: 132,
          pointerR: 168,
          vxAmp: 0.22,
          hotProb: 0.16,
          line: "218,214,204",
          lineA: 0.07,
          dim: "218,214,204",
          dimA: 0.5,
          pointerA: 0.5,
          shadowNear: 16,
          shadowFar: 9,
        };

    const acc = hexToRgb(accentHex);
    const A = `${acc.r},${acc.g},${acc.b}`;
    const divisor = cfg.divisor[density];
    const pointer = { x: -9999, y: -9999, active: false };

    let w = 0;
    let h = 0;
    let nodes: Node[] = [];
    let raf = 0;
    let lastReadout = 0;

    function seed() {
      const N = Math.max(noc ? 20 : 26, Math.min(noc ? 80 : 96, Math.round((w * h) / divisor)));
      nodes = [];
      for (let i = 0; i < N; i++) {
        nodes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * cfg.vxAmp,
          vy: noc ? -(0.05 + Math.random() * 0.22) : (Math.random() - 0.5) * 0.22,
          hot: Math.random() < cfg.hotProb,
          ph: Math.random() * Math.PI * 2,
          r: noc ? 0.7 + Math.random() * 1.5 : 1.9,
        });
      }
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      if (w < 2 || h < 2) return;
      canvas!.width = Math.round(w * dpr);
      canvas!.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    }

    function frame(t: number) {
      ctx!.clearRect(0, 0, w, h);
      let links = 0;
      let pointerLinks = 0;

      // движение + перенос за края
      for (const n of nodes) {
        if (!reduced) {
          n.x += n.vx;
          n.y += n.vy;
        }
        if (noc) {
          if (n.y < -20) {
            n.y = h + 20;
            n.x = Math.random() * w;
          }
          if (n.x < -20) n.x = w + 20;
          if (n.x > w + 20) n.x = -20;
        } else {
          if (n.x < -24) n.x = w + 24;
          if (n.x > w + 24) n.x = -24;
          if (n.y < -24) n.y = h + 24;
          if (n.y > h + 24) n.y = -24;
        }
      }

      // межузловые нити
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < cfg.maxDist) {
            links++;
            const al = 1 - d / cfg.maxDist;
            ctx!.strokeStyle = `rgba(${cfg.line},${(cfg.lineA * al).toFixed(3)})`;
            ctx!.lineWidth = 1;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
          }
        }
      }

      // нити к курсору (акцент)
      if (pointer.active) {
        for (const n of nodes) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const d = Math.hypot(dx, dy);
          if (d < cfg.pointerR) {
            pointerLinks++;
            const al = 1 - d / cfg.pointerR;
            ctx!.strokeStyle = `rgba(${A},${(cfg.pointerA * al).toFixed(3)})`;
            ctx!.lineWidth = 1;
            ctx!.beginPath();
            ctx!.moveTo(n.x, n.y);
            ctx!.lineTo(pointer.x, pointer.y);
            ctx!.stroke();
          }
        }
      }

      // узлы
      for (const n of nodes) {
        const pd = pointer.active ? Math.hypot(n.x - pointer.x, n.y - pointer.y) : 99999;
        const near = pd < cfg.pointerR;
        if (n.hot || near) {
          const pulse = reduced ? (noc ? 0.7 : 0.6) : 0.5 + 0.5 * Math.sin(t / (noc ? 760 : 720) + n.ph);
          const radius = noc ? (near ? n.r + 1 : n.r) : near ? 2.7 : 1.9;
          const alpha = near ? 0.95 : (noc ? 0.28 + 0.55 * pulse : 0.32 + 0.5 * pulse);
          ctx!.beginPath();
          ctx!.arc(n.x, n.y, radius, 0, Math.PI * 2);
          ctx!.fillStyle = `rgba(${A},${alpha.toFixed(3)})`;
          ctx!.shadowColor = `rgba(${A},0.9)`;
          ctx!.shadowBlur = near ? cfg.shadowNear : cfg.shadowFar;
          ctx!.fill();
          ctx!.shadowBlur = 0;
        } else {
          ctx!.beginPath();
          ctx!.arc(n.x, n.y, noc ? n.r * 0.7 : 1.3, 0, Math.PI * 2);
          ctx!.fillStyle = `rgba(${cfg.dim},${cfg.dimA})`;
          ctx!.fill();
        }
      }

      // живой счётчик (throttle ~280ms)
      const el = readoutRef?.current;
      if (el && t - lastReadout > 280) {
        lastReadout = t;
        const value = noc ? pointerLinks : links;
        el.textContent = String(value).padStart(3, "0");
      }

      if (!reduced) raf = requestAnimationFrame(frame);
    }

    const onMove = (e: PointerEvent) => {
      const rect = canvas!.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) {
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;
      } else {
        pointer.active = false;
        pointer.x = -9999;
        pointer.y = -9999;
      }
    };

    // ResizeObserver — переживает смену редакции/композиции без resize окна
    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });

    resize();
    if (reduced) requestAnimationFrame(frame);
    else raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [mode, accentHex, density, readoutRef]);

  return <canvas ref={canvasRef} className={className} style={style} aria-hidden />;
}
