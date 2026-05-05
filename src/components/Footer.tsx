"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import ProgramamosWordmark from "@/components/ProgramamosWordmark";
import ScrollReveal from "@/components/ScrollReveal";
import { SITE, getWhatsappUrl, mailtoHref } from "@/lib/site";
import { IconArrowUp } from "@/components/icons";

const telHref = `tel:+${SITE.phoneE164}`;

function Label({ children }: { children: ReactNode }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-hero-white/40">
      {children}
    </p>
  );
}

export default function Footer() {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const whatsappHref = getWhatsappUrl(
    "Hola Programamos, estoy interesado en un proyecto con ustedes.",
  );

  return (
    <footer id="contacto" className="relative bg-hero-black">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <ScrollReveal>
        {/* Bloque principal: tres columnas en desktop */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-0 lg:divide-x lg:divide-hero-white/10">
          <div className="lg:col-span-4 lg:pr-10 xl:pr-14">
            <Label>Estudio</Label>
            <div className="mt-5 flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
              <Link
                href="/"
                className="group relative shrink-0 overflow-hidden rounded-full transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-programamos-accent focus-visible:ring-offset-2 focus-visible:ring-offset-hero-black"
                aria-label="Programamos, inicio"
              >
                <span className="relative block h-[4.5rem] w-[4.5rem] sm:h-20 sm:w-20">
                  <Image
                    src="/brain.png"
                    alt=""
                    fill
                    sizes="(max-width: 640px) 72px, 80px"
                    className="-scale-x-100 object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </span>
              </Link>
              <div className="min-w-0 flex-1">
                <p className="font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-hero-white sm:text-xl">
                  Diseño y desarrollo de software a la medida.
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-hero-white/55">
                  Productos digitales para equipos que necesitan herramientas claras,
                  estables y fáciles de adoptar.
                </p>
              </div>
            </div>
          </div>

          <nav
            className="border-t border-hero-white/10 pt-12 lg:col-span-3 lg:border-t-0 lg:px-8 lg:pt-0 xl:px-10"
            aria-label="Contacto"
          >
            <Label>Contacto</Label>
            <ul className="mt-6 space-y-4">
              <li>
                <a
                  href={telHref}
                  className="text-[15px] font-medium text-hero-white transition-colors hover:text-programamos-accent"
                >
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={mailtoHref}
                  className="break-all text-[15px] font-medium text-hero-white transition-colors hover:text-programamos-accent"
                >
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[15px] font-medium text-hero-white transition-colors hover:text-programamos-accent"
                >
                  WhatsApp · {SITE.phoneDisplay}
                </a>
              </li>
            </ul>
          </nav>

          <section
            id="preguntas-respuestas"
            className="border-t border-hero-white/10 pt-12 scroll-mt-28 lg:col-span-5 lg:border-t-0 lg:pl-8 lg:pt-0 xl:pl-10"
            aria-labelledby="footer-consultas-heading"
          >
            <h3 id="footer-consultas-heading" className="text-[11px] font-semibold uppercase tracking-[0.28em] text-hero-white/40">
              Sobre tu proyecto
            </h3>
            <p className="mt-6 text-[15px] leading-relaxed text-hero-white/60">
              Cada proyecto es distinto. Si tienes dudas sobre plazos, costos o
              cómo encaja el software con tu operación, escríbenos y lo vemos
              juntos.
            </p>
          </section>
        </div>

        {/* Ubicación y legal */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-hero-white/10 pt-14 sm:mt-20 sm:gap-12 lg:grid-cols-2 lg:items-end">
          <div>
            <Label>Ubicación</Label>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-hero-white/65">
              Estamos en Colombia y en remoto para el mundo: acompañamos equipos
              desde cualquier lugar con el mismo estándar.{" "}
              <span
                className="inline-block align-[-0.1em] text-lg leading-none"
                role="img"
                aria-label="Colombia"
              >
                🇨🇴
              </span>
            </p>
          </div>

          <div className="flex flex-col gap-5 lg:items-end lg:text-right">
            <p className="text-sm text-hero-white/50">
              © {new Date().getFullYear()} {SITE.shortName}. Todos los derechos
              reservados.
            </p>
            <Link
              href="#top"
              className="inline-flex items-center justify-center gap-2 self-start rounded-full border border-hero-white/20 bg-hero-white/[0.04] px-4 py-2.5 text-sm font-semibold text-hero-white/85 transition-[border-color,color,background-color] hover:border-hero-white/35 hover:bg-hero-white/[0.07] lg:self-end"
            >
              <IconArrowUp className="h-4 w-4" />
              Volver arriba
            </Link>
          </div>
        </div>
        </ScrollReveal>
      </div>

      {/* Firma visual */}
      <div className="flex w-full justify-center px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-12 md:px-8 lg:px-10">
        <ScrollReveal variant="scale-in">
        <h2
          className="font-hero-logo inline-block w-full max-w-[min(100%,92rem)] text-center text-[clamp(2.5rem,7vw,7.5rem)] font-semibold leading-[0.92] tracking-[-0.035em] text-hero-white drop-shadow-[0_4px_48px_rgba(19,20,19,0.35)] whitespace-nowrap sm:text-[clamp(2.75rem,7.8vw,8.5rem)] md:text-[clamp(3rem,8vw,9.5rem)] lg:text-[clamp(3.25rem,8.25vw,10.5rem)] xl:text-[clamp(3.5rem,8.5vw,11rem)]"
          aria-label="programamos"
        >
          <ProgramamosWordmark reduceMotion={reduceMotion} />
        </h2>
        </ScrollReveal>
      </div>
    </footer>
  );
}
