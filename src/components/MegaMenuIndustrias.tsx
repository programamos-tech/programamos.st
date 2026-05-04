"use client";

import Link from "next/link";
import { useEffect } from "react";
import { getWhatsappUrl } from "@/lib/site";

type MegaMenuIndustriasProps = {
  open: boolean;
  onClose: () => void;
};

const WA_PREFIX =
  "Hola Programamos, trabajo en la vertical de ";

function contactHref(vertical: string) {
  return getWhatsappUrl(`${WA_PREFIX}${vertical}`);
}

/** 4 bloques agrupados: misma clave de contacto por grupo */
const GRUPOS = [
  {
    title: "Retail, inventario y ventas",
    includes: "Tiendas, e‑commerce, stock, logística",
    blurb: "Especialidad fuerte en inventario y operación de comercio.",
    highlight: true,
  },
  {
    title: "Facturación y clientes",
    includes: "FE, cartera, historial, cobros",
    blurb: "Lo que más dominamos junto al stock.",
    highlight: true,
  },
  {
    title: "Salud, gym y gastronomía",
    includes: "Clínicas, gimnasios, restaurantes, delivery",
    blurb: "Turnos, membresías, pedidos y caja a tu medida.",
    highlight: false,
  },
  {
    title: "Educación y pymes",
    includes: "Academias, servicios, procesos a medida",
    blurb: "Cuando el software de caja no alcanza.",
    highlight: false,
  },
];

export default function MegaMenuIndustrias({
  open,
  onClose,
}: MegaMenuIndustriasProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  const ctaHref = getWhatsappUrl(
    "Hola Programamos, quiero contarles sobre mi industria y operación.",
  );

  if (!open) return null;

  return (
    <>
      <button
        type="button"
        aria-label="Cerrar menú"
        className="fixed inset-0 z-40 bg-hero-black/45 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div
        id="mega-industrias"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mega-industrias-title"
        className="font-nav absolute left-0 right-0 top-full z-50 border-b border-hero-white/10 bg-hero-black/95 shadow-[0_28px_80px_-20px_rgba(19,20,19,0.65)] backdrop-blur-2xl"
      >
        <div className="mx-auto max-h-[min(85vh,calc(100vh-5rem))] max-w-[1400px] overflow-y-auto px-5 py-8 sm:px-8 lg:max-h-none lg:overflow-visible lg:px-10 lg:py-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-6 lg:items-stretch">
            <div className="flex flex-col justify-between gap-6 rounded-2xl border border-hero-white/10 bg-hero-white/5 p-6 lg:col-span-4">
              <div>
                <p
                  id="mega-industrias-title"
                  className="text-lg font-semibold leading-snug tracking-[-0.03em] text-hero-white"
                >
                  Inventario, facturación y clientes — nuestro foco.
                </p>
                <p className="mt-3 text-[13px] leading-relaxed text-hero-white/55">
                  Retail, salud, gym, gastronomía y más: mismo criterio, menos
                  excusa genérica.
                </p>
              </div>
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="inline-flex w-fit items-center gap-2 rounded-full bg-programamos-accent px-6 py-3 text-[13px] font-semibold text-hero-white shadow-[0_12px_40px_-8px_rgba(255,95,87,0.45)] transition-transform hover:scale-[1.02]"
              >
                Hablemos
                <span aria-hidden className="text-base leading-none">
                  →
                </span>
              </a>
            </div>

            <div className="lg:col-span-5">
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-hero-white/45">
                Por sector
              </p>
              <ul className="flex flex-col gap-1">
                {GRUPOS.map((row) => (
                  <li key={row.title}>
                    <a
                      href={contactHref(row.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={onClose}
                      className={`block rounded-xl px-2 py-2 transition-colors hover:bg-hero-white/5 ${
                        row.highlight ? "bg-hero-white/5" : ""
                      }`}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span className="text-base font-semibold text-hero-white">
                          {row.title}
                        </span>
                        {row.highlight ? (
                          <span className="shrink-0 rounded-full bg-programamos/25 px-1.5 py-0.5 text-[9px] font-bold uppercase text-programamos-accent">
                            Core
                          </span>
                        ) : null}
                      </span>
                      <p className="text-[12px] text-hero-white/40">
                        {row.includes}
                      </p>
                      <p className="mt-0.5 text-[13px] text-hero-white/55">
                        {row.blurb}
                      </p>
                    </a>
                  </li>
                ))}
              </ul>
              <Link
                href="#marcas"
                className="mt-5 inline-block text-[13px] font-semibold text-hero-white/55 underline decoration-hero-white/20 underline-offset-2 hover:text-hero-white"
                onClick={onClose}
              >
                Ver marcas →
              </Link>
            </div>

            {/* Visual */}
            <div className="hidden min-h-[200px] lg:col-span-3 lg:block">
              <div className="relative h-full min-h-[200px] overflow-hidden rounded-2xl bg-gradient-to-br from-hero-black to-hero-black ring-1 ring-hero-white/10">
                <div className="flex h-full flex-col justify-center gap-3 p-5">
                  <div className="rounded-lg border border-hero-white/10 bg-hero-white/5 p-2.5 shadow-none backdrop-blur-sm">
                    <p className="text-[9px] font-bold uppercase tracking-wider text-hero-white/45">
                      Stock · factura · cliente
                    </p>
                    <div className="mt-2 flex gap-1.5">
                      <div className="h-8 flex-1 rounded bg-programamos/30" />
                      <div className="h-8 flex-1 rounded bg-hero-white/10" />
                    </div>
                  </div>
                  <p className="text-center text-[10px] text-hero-white/40">
                    Un flujo, tu operación
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex justify-end border-t border-hero-white/10 pt-6 lg:hidden">
            <button
              type="button"
              className="text-sm font-semibold text-hero-white/70 hover:text-hero-white"
              onClick={onClose}
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
