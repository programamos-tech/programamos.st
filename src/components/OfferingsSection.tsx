import ScrollReveal from "@/components/ScrollReveal";
import { getWhatsappUrl } from "@/lib/site";

/** Misma lógica que el scroll del hero: círculo con borde fino y flecha ligera */
function ArrowCircle() {
  return (
    <span
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-hero-white/40 text-hero-white transition-[border-color,color,transform] duration-200 group-hover:border-programamos-accent group-hover:text-programamos-accent"
      aria-hidden
    >
      <svg
        className="h-4 w-4 translate-x-[1px]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.75}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 5l7 7-7 7"
        />
      </svg>
    </span>
  );
}

/** Mini mockup: landing — monocromo (misma línea que megamenú servicios) */
function TemplateSitioWeb() {
  return (
    <div className="flex h-full w-full items-center justify-center p-4 sm:p-5">
      <div className="w-full max-w-[220px] overflow-hidden rounded-md border border-hero-white/10 bg-hero-white/[0.04] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-1.5 border-b border-hero-white/10 bg-hero-white/[0.05] px-2.5 py-2">
          <span className="h-2 w-2 rounded-full bg-hero-white/25" />
          <span className="h-2 w-2 rounded-full bg-hero-white/25" />
          <span className="h-2 w-2 rounded-full bg-hero-white/25" />
        </div>
        <div className="space-y-2 p-3">
          <div className="relative h-16 overflow-hidden rounded border border-hero-white/10 bg-gradient-to-b from-hero-white/[0.12] to-hero-white/[0.04] shadow-inner shadow-black/30">
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-hero-white/15" />
          </div>
          <div className="h-2 w-4/5 rounded bg-hero-white/18" />
          <div className="h-2 w-3/5 rounded bg-hero-white/12" />
          <div className="mt-3 grid grid-cols-3 gap-1.5">
            <div className="aspect-square rounded border border-hero-white/12 bg-hero-white/[0.08]" />
            <div className="aspect-square rounded border border-hero-white/10 bg-hero-white/[0.06]" />
            <div className="aspect-square rounded border border-hero-white/10 bg-hero-white/[0.05]" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Panel + contenido — plataforma, tonos grises */
function TemplatePlataforma() {
  return (
    <div className="flex h-full w-full items-center justify-center p-4 sm:p-5">
      <div className="flex h-[140px] w-full max-w-[240px] overflow-hidden rounded-md border border-hero-white/10 bg-hero-white/[0.04] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)] sm:h-[155px]">
        <div className="w-[22%] shrink-0 border-r border-hero-white/10 bg-hero-white/[0.06] p-2 shadow-inner shadow-black/30">
          <div className="mb-2 h-2 w-full rounded bg-hero-white/20" />
          <div className="space-y-1.5">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className={`h-1.5 rounded ${i === 1 ? "bg-hero-white/35" : "bg-hero-white/12"}`}
              />
            ))}
          </div>
        </div>
        <div className="min-w-0 flex-1 space-y-2 p-2.5">
          <div className="h-2 w-2/3 rounded bg-hero-white/18" />
          <div className="grid grid-cols-2 gap-2">
            <div className="h-14 rounded-md border border-hero-white/12 bg-hero-white/[0.08]" />
            <div className="h-14 rounded-md border border-hero-white/10 bg-hero-white/[0.05]" />
            <div className="h-14 rounded-md border border-hero-white/10 bg-hero-white/[0.04]" />
            <div className="h-14 rounded-md border border-hero-white/12 bg-hero-white/[0.07] ring-1 ring-hero-white/10" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Grid tipo catálogo — tienda, variaciones solo en gris */
function TemplateTienda() {
  return (
    <div className="flex h-full w-full items-center justify-center p-4 sm:p-5">
      <div className="w-full max-w-[240px] space-y-2.5 rounded-md border border-hero-white/10 bg-hero-white/[0.04] p-2.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)]">
        <div className="flex gap-2">
          <div className="h-2 flex-1 rounded bg-hero-white/14" />
          <div className="h-6 w-6 shrink-0 rounded border border-hero-white/15 bg-hero-white/[0.1]" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="overflow-hidden rounded-md border border-hero-white/10 bg-hero-white/[0.03]"
            >
              <div
                className={
                  i === 1
                    ? "aspect-[5/4] bg-gradient-to-br from-hero-white/[0.14] to-hero-white/[0.05]"
                    : i === 2
                      ? "aspect-[5/4] bg-gradient-to-br from-hero-white/[0.11] to-hero-white/[0.04]"
                      : i === 3
                        ? "aspect-[5/4] bg-gradient-to-br from-hero-white/[0.12] to-hero-white/[0.045]"
                        : "aspect-[5/4] bg-gradient-to-br from-hero-white/[0.1] to-hero-white/[0.035]"
                }
              />
              <div className="space-y-1 p-1.5">
                <div className="h-1.5 w-4/5 rounded bg-hero-white/16" />
                <div className="h-1.5 w-1/2 rounded bg-hero-white/11" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Tablero / tabla — sistema, UI neutra */
function TemplateSistema() {
  return (
    <div className="flex h-full w-full items-center justify-center p-4 sm:p-5">
      <div className="w-full max-w-[240px] overflow-hidden rounded-md border border-hero-white/10 bg-hero-white/[0.04] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)]">
        <div className="flex items-center justify-between border-b border-hero-white/10 bg-hero-white/[0.05] px-2.5 py-2">
          <div className="h-2 w-1/3 rounded bg-hero-white/22" />
          <div className="h-5 w-14 rounded border border-hero-white/18 bg-hero-white/[0.12] ring-1 ring-hero-white/10" />
        </div>
        <div className="p-2">
          <div className="mb-1.5 grid grid-cols-4 gap-1 border-b border-hero-white/10 pb-1">
            {["", "", "", ""].map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded ${
                  i === 0
                    ? "bg-hero-white/20"
                    : i === 1
                      ? "bg-hero-white/14"
                      : "bg-hero-white/11"
                }`}
              />
            ))}
          </div>
          {[1, 2, 3, 4].map((row) => (
            <div
              key={row}
              className="mb-1 grid grid-cols-4 gap-1 border-b border-hero-white/[0.06] py-1.5 last:mb-0"
            >
              <div
                className={`h-1.5 rounded ${
                  row === 1 ? "bg-hero-white/18" : "bg-hero-white/12"
                }`}
              />
              <div className="h-1.5 rounded bg-hero-white/10" />
              <div className="h-1.5 rounded bg-hero-white/10" />
              <div
                className={
                  row === 2
                    ? "h-1.5 rounded bg-hero-white/16 ring-1 ring-hero-white/10"
                    : "h-1.5 rounded bg-hero-white/10"
                }
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const CARDS = [
  {
    num: "01",
    title: "Sitio web",
    blurb: "Landings y sitios corporativos pensados para conversión.",
    wa: "Hola, me interesa un sitio web (landing o corporativo).",
    Visual: TemplateSitioWeb,
  },
  {
    num: "02",
    title: "Plataforma web",
    blurb:
      "Producto y paneles a medida: flujos que reflejan cómo trabaja tu equipo.",
    wa: "Hola, quiero conversar sobre una plataforma web a medida.",
    Visual: TemplatePlataforma,
  },
  {
    num: "03",
    title: "Tienda en línea",
    blurb: "E-commerce con inventario, pagos y operación acorde a tu negocio.",
    wa: "Hola, necesito una tienda en línea.",
    Visual: TemplateTienda,
  },
  {
    num: "04",
    title: "Sistema de gestión",
    blurb:
      "Facturación, stock, cartera y procesos internos en un solo lugar.",
    wa: "Hola, busco un sistema de gestión para mi operación.",
    Visual: TemplateSistema,
  },
] as const;

/**
 * Sección alineada al hero: mockups monocromos (misma lectura que el megamenú de servicios).
 */
export default function OfferingsSection() {
  return (
    <section
      id="servicios"
      className="relative bg-hero-black py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <ScrollReveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-hero-white/45">
            LO QUE CONSTRUIMOS
          </p>
          <h2 className="font-display mt-5 max-w-4xl text-[clamp(1.65rem,3.6vw,2.5rem)] font-semibold leading-tight tracking-[-0.03em] text-hero-white">
            Todo lo que tu negocio necesita en digital.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-hero-white/65 sm:text-lg">
            Desde tu presencia en línea hasta los sistemas internos de tu operación — lo construimos todo con el mismo estándar de diseño y desarrollo.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 lg:mt-16 lg:grid-cols-4 lg:gap-x-6">
          {CARDS.map(({ num, title, blurb, wa, Visual }, index) => {
            const href = getWhatsappUrl(wa);
            return (
              <ScrollReveal key={num} delayMs={index * 85}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-programamos-accent focus-visible:ring-offset-2 focus-visible:ring-offset-hero-black"
              >
                <div className="relative aspect-[4/3] min-h-[200px] overflow-hidden rounded-lg bg-hero-white/[0.06] ring-1 ring-hero-white/12 transition-[box-shadow,ring-color,background-color] duration-200 group-hover:bg-hero-white/[0.08] group-hover:ring-hero-white/18">
                  <span
                    className="pointer-events-none absolute -right-1 -top-2 z-0 select-none font-display text-[clamp(3.5rem,12vw,5rem)] font-bold leading-none text-hero-white/[0.07]"
                    aria-hidden
                  >
                    {num}
                  </span>
                  <div className="relative z-10 h-full">
                    <Visual />
                  </div>
                </div>

                <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.28em] text-hero-white/40">
                  Soluciones
                </p>
                <div className="mt-2 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-hero-white sm:text-xl">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-hero-white/60">
                      {blurb}
                    </p>
                  </div>
                  <ArrowCircle />
                </div>
              </a>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
