import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import { getWhatsappUrl } from "@/lib/site";

/**
 * Cierre antes del footer: invitación a conversar (misma línea visual que marcas / hero oscuro).
 */
export default function CtaSection() {
  const primaryHref = getWhatsappUrl(
    "Hola Programamos, quiero contarles qué necesito en mi negocio.",
  );
  const primaryLabel = "Escríbenos por WhatsApp";

  return (
    <section
      id="hablamos"
      className="relative border-t border-hero-white/10 bg-hero-black py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 text-center sm:px-8 lg:px-10">
        <ScrollReveal>
        <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-hero-white/45">
          Siguiente paso
        </p>
        <h2 className="font-hero-logo mt-5 text-[clamp(1.65rem,4vw,2.65rem)] font-semibold leading-tight tracking-[-0.03em] text-hero-white">
          Queremos escuchar tu necesidad
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-hero-white/65 sm:text-lg">
          Cuéntanos qué necesitas lograr —operación, ventas, procesos o un producto
          digital— y vemos juntos cómo encaja el software en tu día a día.
        </p>

        <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-5">
          <a
            href={primaryHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-14 min-w-[220px] items-center justify-center gap-2.5 rounded-full bg-hero-white px-10 text-[15px] font-semibold text-hero-black shadow-[0_20px_50px_-12px_rgba(19,20,19,0.45)] transition-[transform,box-shadow] duration-200 hover:scale-[1.02] hover:shadow-[0_24px_60px_-12px_rgba(19,20,19,0.5)] active:scale-[0.99]"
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
            href="#contacto"
            className="inline-flex h-14 min-w-[220px] items-center justify-center gap-2.5 rounded-full border border-hero-white/35 bg-hero-white/10 px-10 text-[15px] font-semibold text-hero-white backdrop-blur-sm transition-colors duration-200 hover:border-hero-white/50 hover:bg-hero-white/15"
          >
            Datos de contacto
            <span className="text-lg" aria-hidden>
              →
            </span>
          </Link>
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
