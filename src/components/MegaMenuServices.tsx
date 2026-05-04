"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getWhatsappUrl } from "@/lib/site";

type MegaMenuServicesProps = {
  open: boolean;
  onClose: () => void;
};

const WA_PREFIX = "Hola Programamos, me interesa conocer más sobre: ";

function contactHref(label: string) {
  return getWhatsappUrl(`${WA_PREFIX}${label}`);
}

const SIDEBAR = [
  {
    id: "desarrollo" as const,
    label: "Desarrollo",
  },
  {
    id: "consultoria" as const,
    label: "Consultoría",
  },
  {
    id: "licencias" as const,
    label: "Licencias",
  },
] as const;

const SERVICIOS_DESARROLLO = [
  {
    title: "Sitios web",
    blurb: "Landings y sitios corporativos pensados para conversión.",
  },
  {
    title: "Plataformas web",
    blurb:
      "¿Tenés una idea o necesitás una plataforma alineada a tu negocio? Desarrollamos a la medida: producto, paneles y flujos que reflejan cómo trabajás.",
  },
  {
    title: "Tiendas en línea",
    blurb: "E‑commerce con inventario, pagos y operación acorde a tu negocio.",
  },
  {
    title: "Sistemas de gestión",
    blurb: "Facturación, stock, cartera y procesos internos en un solo lugar.",
  },
];

function ChevronRight({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden
    >
      <path
        fillRule="evenodd"
        d="M7.21 14.77a.75.75 0 01.02-1.06L10.94 10 7.23 6.29a.75.75 0 111.06-1.06l4.25 4.25a.75.75 0 010 1.06l-4.25 4.25a.75.75 0 01-1.06-.02z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function MegaMenuServices({ open, onClose }: MegaMenuServicesProps) {
  const [active, setActive] = useState<(typeof SIDEBAR)[number]["id"]>(
    "desarrollo",
  );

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

  useEffect(() => {
    if (open) setActive("desarrollo");
  }, [open]);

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
        id="mega-servicios"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mega-servicios-title"
        className="font-nav absolute left-0 right-0 top-full z-50 border-b border-hero-white/10 bg-hero-black/95 shadow-[0_28px_80px_-20px_rgba(19,20,19,0.65)] backdrop-blur-2xl"
      >
        <div className="mx-auto max-h-[min(85vh,calc(100vh-5rem))] max-w-[1400px] overflow-y-auto px-5 py-10 sm:px-8 lg:max-h-none lg:overflow-visible lg:px-10 lg:py-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-3 lg:border-r lg:border-hero-white/10 lg:pr-8">
              <p
                id="mega-servicios-title"
                className="mb-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-hero-white/45"
              >
                Qué hacemos
              </p>
              <ul className="flex flex-col gap-1">
                {SIDEBAR.map((cat) => {
                  const isOn = active === cat.id;
                  return (
                    <li key={cat.id}>
                      <button
                        type="button"
                        onClick={() => setActive(cat.id)}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-[13px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                          isOn
                            ? "bg-hero-white/10 text-hero-white"
                            : "text-hero-white/40 hover:bg-hero-white/5 hover:text-hero-white/80"
                        }`}
                      >
                        {cat.label}
                        <ChevronRight
                          className={`h-4 w-4 shrink-0 ${isOn ? "text-hero-white/60" : "text-hero-white/25"}`}
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Centro */}
            <div className="lg:col-span-5">
              {active === "desarrollo" && (
                <ul className="flex flex-col gap-1">
                  {SERVICIOS_DESARROLLO.map((s) => (
                    <li key={s.title}>
                      <a
                        href={contactHref(s.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block rounded-xl px-2 py-2.5 transition-colors hover:bg-hero-white/5"
                        onClick={onClose}
                      >
                        <span className="block text-lg font-semibold tracking-[-0.03em] text-hero-white sm:text-xl">
                          {s.title}
                        </span>
                        <span className="mt-1 block text-[13px] leading-relaxed text-hero-white/55">
                          {s.blurb}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}

              {active === "consultoria" && (
                <div className="space-y-6">
                  <p className="text-xl font-semibold tracking-[-0.03em] text-hero-white sm:text-2xl">
                    Acompañamiento y definición
                  </p>
                  <ul className="space-y-4">
                    <li>
                      <Link
                        href="#marcas"
                        className="text-lg font-semibold text-hero-white underline-offset-4 hover:text-hero-white/85 hover:underline"
                        onClick={onClose}
                      >
                        Marcas con las que construimos
                      </Link>
                      <p className="mt-1 text-[13px] leading-relaxed text-hero-white/50">
                        Confianza y operación real, no logos de relleno.
                      </p>
                    </li>
                    <li>
                      <Link
                        href="#contacto"
                        className="text-lg font-semibold text-hero-white underline-offset-4 hover:text-hero-white/85 hover:underline"
                        onClick={onClose}
                      >
                        Contacto y próximos pasos
                      </Link>
                      <p className="mt-1 text-[13px] leading-relaxed text-hero-white/50">
                        Escribinos desde el pie del sitio o por WhatsApp.
                      </p>
                    </li>
                  </ul>
                </div>
              )}

              {active === "licencias" && (
                <div className="space-y-4">
                  <p className="text-xl font-semibold tracking-[-0.03em] text-hero-white sm:text-2xl">
                    Sistemas con licencia anual
                  </p>
                  <p className="text-[15px] leading-relaxed text-hero-white/55">
                    Productos con plan por año: implementación en tu negocio,
                    capacitación del equipo y soporte acordado. Ideal cuando
                    necesitás operación lista sin desarrollar desde cero.
                  </p>
                  <Link
                    href="#contacto"
                    className="inline-flex text-[15px] font-semibold text-programamos-accent underline decoration-hero-white/25 underline-offset-4 hover:text-hero-white hover:decoration-programamos-accent"
                    onClick={onClose}
                  >
                    Consultar por licencias →
                  </Link>
                </div>
              )}
            </div>

            {/* Visual */}
            <div className="hidden lg:col-span-4 lg:block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-hero-black ring-1 ring-hero-white/10">
                <div className="absolute inset-6 rounded-xl border border-hero-white/10 bg-hero-black/90 p-4 shadow-[0_20px_50px_-20px_rgba(19,20,19,0.55)]">
                  <div className="mb-3 flex gap-2">
                    <span className="h-2 w-8 rounded-full bg-hero-white/18" />
                    <span className="h-2 w-4 rounded-full bg-hero-white/12" />
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 w-full rounded bg-hero-white/12" />
                    <div className="h-2 w-[80%] rounded bg-hero-white/10" />
                    <div className="mt-4 grid grid-cols-3 gap-2">
                      <div className="aspect-square rounded-lg border border-hero-white/10 bg-hero-white/[0.07]" />
                      <div className="aspect-square rounded-lg border border-hero-white/10 bg-hero-white/[0.05]" />
                      <div className="aspect-square rounded-lg border border-hero-white/10 bg-hero-white/[0.06]" />
                    </div>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-center text-[11px] font-medium tracking-wide text-hero-white/40">
                Producto digital · UX · ingeniería
              </p>
            </div>
          </div>

          <div className="mt-10 flex justify-end border-t border-hero-white/10 pt-6 lg:hidden">
            <button
              type="button"
              className="font-nav text-sm font-semibold text-hero-white/70 hover:text-hero-white"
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
