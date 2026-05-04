"use client";

import { useEffect, useRef, useState } from "react";
import rough from "roughjs/bundled/rough.esm.js";
import ScrollReveal from "@/components/ScrollReveal";
import { PROCESS_SECTION_VIDEO } from "@/lib/videos";

const STEPS = [
  {
    title: "Escuchamos",
    blurb: "Qué haces hoy y qué necesitas lograr.",
  },
  {
    title: "Diseñamos",
    blurb: "Cómo se verá y se usará, antes de programar.",
  },
  {
    title: "Desarrollamos",
    blurb: "Lo construimos por etapas; cada entrega muestra avance.",
  },
  {
    title: "Lanzamos",
    blurb: "Lo ponemos en marcha cuando está listo.",
  },
  {
    title: "Implementamos",
    blurb: "Lo conectamos con tus sistemas y datos.",
  },
  {
    title: "Capacitamos",
    blurb: "Tu equipo aprende a usarlo en la práctica.",
  },
  {
    title: "Damos soporte",
    blurb: "Seguimos para dudas, fallos y mejoras.",
  },
] as const;

/**
 * Mapa de proceso: video + timeline; tipografía y capas alineadas al hero (oscuro neutro).
 */
export default function WorkflowBoardSection() {
  const [reduceMotion, setReduceMotion] = useState(false);
  const boardRef = useRef<HTMLDivElement>(null);
  const frameSvgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const board = boardRef.current;
    const svg = frameSvgRef.current;
    if (!board || !svg) return;

    let ro: ResizeObserver | null = null;

    const draw = () => {
      const { width, height } = board.getBoundingClientRect();
      if (width < 2 || height < 2) return;
      svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
      svg.setAttribute("width", String(width));
      svg.setAttribute("height", String(height));
      while (svg.firstChild) {
        svg.removeChild(svg.firstChild);
      }
      const rc = rough.svg(svg, { options: { seed: 7 } });
      const pad = 24;
      const w = width - pad * 2;
      const h = height - pad * 2;
      const border = rc.rectangle(pad, pad, w, h, {
        roughness: 1.35,
        bowing: 0.8,
        stroke: "rgba(212, 212, 216, 0.82)",
        strokeWidth: 2.4,
      });
      svg.appendChild(border);
    };

    draw();
    ro = new ResizeObserver(() => draw());
    ro.observe(board);

    return () => {
      ro?.disconnect();
    };
  }, [reduceMotion]);

  return (
    <section
      id="proceso"
      className="relative min-h-[100dvh] overflow-hidden bg-hero-black"
    >
      {!reduceMotion && (
        <video
          key={PROCESS_SECTION_VIDEO}
          className="absolute inset-0 z-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
        >
          <source src={PROCESS_SECTION_VIDEO} type="video/mp4" />
        </video>
      )}

      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-hero-black/55 via-hero-black/25 to-hero-black/70"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_120%_80%_at_50%_40%,transparent_0%,rgba(19,20,19,0.45)_100%)]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex min-h-[100dvh] max-w-[1400px] flex-col justify-center px-3 py-20 sm:px-5 lg:px-6">
        <ScrollReveal className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-hero-white/50">
            Proceso
          </p>
          <h2 className="font-display mt-4 text-[clamp(1.5rem,4vw,2.25rem)] font-semibold tracking-[-0.03em] text-hero-white">
            Cómo trabajamos
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-hero-white/55">
            Del primer encuentro al soporte continuo, en pasos claros.
          </p>
        </ScrollReveal>

        {/* Mapa horizontal */}
        <ScrollReveal className="mt-12 hidden w-full md:mt-14 md:block">
        <div ref={boardRef} className="relative mx-auto w-full">
          <svg
            ref={frameSvgRef}
            className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
            aria-hidden
          />

          <div className="relative z-10 px-6 pb-10 pt-8 sm:px-8 sm:pb-12 sm:pt-10 md:px-10 lg:px-11">
            {/* Línea recta + puntos circulares (CSS: sin deformar el círculo como preserveAspectRatio none) */}
            <div className="relative mb-6 sm:mb-8">
              <div
                className="pointer-events-none absolute left-[calc((100%-1.5rem)/14)] right-[calc((100%-1.5rem)/14)] top-1/2 z-0 h-[2px] -translate-y-1/2 bg-gradient-to-r from-hero-white/15 via-hero-white/30 to-hero-white/15 sm:left-[calc((100%-2.25rem)/14)] sm:right-[calc((100%-2.25rem)/14)] lg:left-[calc((100%-3rem)/14)] lg:right-[calc((100%-3rem)/14)] xl:left-[calc((100%-3.75rem)/14)] xl:right-[calc((100%-3.75rem)/14)]"
                aria-hidden
              />
              <div className="relative z-10 grid grid-cols-7 gap-x-1 sm:gap-x-1.5 lg:gap-x-2 xl:gap-x-2.5">
                {STEPS.map((step) => (
                  <div
                    key={`dot-${step.title}`}
                    className="flex justify-center py-2"
                  >
                    <span
                      className="box-border block h-3 w-3 shrink-0 rounded-full bg-hero-white/45 ring-2 ring-hero-black/40"
                      aria-hidden
                    />
                  </div>
                ))}
              </div>
            </div>

            <ol className="grid grid-cols-2 gap-x-2 gap-y-8 sm:grid-cols-4 sm:gap-x-2 lg:grid-cols-7 lg:gap-x-2 lg:gap-y-8 xl:gap-x-2.5">
              {STEPS.map((step) => (
                <li
                  key={step.title}
                  className="flex min-w-0 flex-col items-center text-center"
                >
                  <span className="font-display text-[clamp(0.85rem,1.15vw,1rem)] font-semibold leading-tight tracking-[-0.02em] text-hero-white">
                    {step.title}
                  </span>
                  <p className="mt-2 max-w-full px-0 text-[11px] leading-snug text-hero-white/65 sm:text-[12px] sm:leading-relaxed">
                    {step.blurb}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
        </ScrollReveal>

        {/* Móvil */}
        <ScrollReveal className="relative mx-auto mt-12 w-full max-w-md md:hidden">
          <div className="relative pl-8">
            <div
              className="absolute bottom-2 left-[15px] top-2 w-0.5 bg-gradient-to-b from-hero-white/15 via-hero-white/28 to-hero-white/15"
              aria-hidden
            />
            <ol className="relative space-y-8">
              {STEPS.map((step) => (
                <li key={step.title} className="relative">
                  <span
                    className="absolute left-0 top-1.5 box-border h-3 w-3 -translate-x-[3px] rounded-full bg-hero-white/45 ring-2 ring-hero-black/50"
                    aria-hidden
                  />
                  <div>
                    <span className="font-display text-lg font-semibold tracking-[-0.02em] text-hero-white">
                      {step.title}
                    </span>
                    <p className="mt-1.5 text-sm leading-relaxed text-hero-white/60">
                      {step.blurb}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
