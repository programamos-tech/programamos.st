"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ProgramamosWordmark from "@/components/ProgramamosWordmark";
import ScrollReveal from "@/components/ScrollReveal";
import { HERO_BACKGROUND_VIDEO } from "@/lib/videos";
import { getWhatsappUrl } from "@/lib/site";

export default function Hero() {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const primaryHref = getWhatsappUrl(
    "Hola Programamos, quisiera contarles qué necesito en mi negocio.",
  );
  const primaryLabel = "Hablemos";

  return (
    <section id="top" className="relative min-h-[100dvh] overflow-hidden bg-hero-black">
      {!reduceMotion && (
        <video
          key={HERO_BACKGROUND_VIDEO}
          className="absolute inset-0 z-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
        >
          <source src={HERO_BACKGROUND_VIDEO} type="video/mp4" />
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

      <div className="relative z-10 flex min-h-[100dvh] flex-col">
        <div className="flex flex-1 flex-col items-center justify-center px-5 pb-40 pt-28 text-center sm:px-8 sm:pb-44 sm:pt-32 lg:px-10">
          <ScrollReveal className="flex w-full max-w-4xl flex-col items-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-hero-white sm:text-xs">
              Estudio de diseño y desarrollo de software
            </p>

            <h1
              className="font-hero-logo mt-6 max-w-[16ch] text-[clamp(3rem,12vw,7rem)] font-semibold leading-[0.92] tracking-[-0.03em] text-hero-white drop-shadow-[0_4px_48px_rgba(19,20,19,0.35)] sm:max-w-none"
              aria-label="programamos"
            >
              <ProgramamosWordmark reduceMotion={reduceMotion} />
            </h1>

            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-hero-white sm:text-xl sm:leading-relaxed">
              Diseñamos y desarrollamos productos digitales para negocios que quieren
              tecnología hecha a su medida.
            </p>

            <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:gap-5">
              <a
                href={primaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-14 min-w-[200px] items-center justify-center gap-2.5 rounded-full bg-hero-white px-10 text-[15px] font-semibold text-hero-black shadow-[0_20px_50px_-12px_rgba(19,20,19,0.45)] transition-[transform,box-shadow] duration-200 hover:scale-[1.02] hover:shadow-[0_24px_60px_-12px_rgba(19,20,19,0.5)] active:scale-[0.99]"
              >
                {primaryLabel}
                <span
                  className="text-lg transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden
                >
                  →
                </span>
              </a>
              <Link
                href="#servicios"
                className="inline-flex h-14 min-w-[200px] items-center justify-center gap-2.5 rounded-full border border-hero-white/35 bg-hero-white/10 px-10 text-[15px] font-semibold text-hero-white backdrop-blur-sm transition-colors duration-200 hover:border-hero-white/50 hover:bg-hero-white/15"
              >
                Ver servicios
                <span className="text-lg" aria-hidden>
                  →
                </span>
              </Link>
            </div>
          </ScrollReveal>
        </div>

        <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 flex justify-center pb-10 sm:pb-12">
          <ScrollReveal className="pointer-events-auto" variant="fade" delayMs={200}>
            <Link
              href="#servicios"
              className="pointer-events-auto flex flex-col items-center gap-2 text-hero-white transition-colors hover:text-hero-white"
            >
              <span className="font-display text-sm tracking-wide">Scroll</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-hero-white/40">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  aria-hidden
                >
                  <path
                    d="M12 5v14M7 14l5 5 5-5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
