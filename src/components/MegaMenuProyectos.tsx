"use client";

import Link from "next/link";
import { useEffect } from "react";
import { getWhatsappUrl } from "@/lib/site";

type MegaMenuProyectosProps = {
  open: boolean;
  onClose: () => void;
};

export default function MegaMenuProyectos({ open, onClose }: MegaMenuProyectosProps) {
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

  const quoteHref = getWhatsappUrl(
    "Hola, quiero contarles sobre un proyecto que tengo en mente.",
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
        id="mega-proyectos"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mega-proyectos-title"
        className="font-nav absolute left-0 right-0 top-full z-50 border-b border-hero-white/10 bg-hero-black/95 shadow-[0_28px_80px_-20px_rgba(19,20,19,0.65)] backdrop-blur-2xl"
      >
        <div className="mx-auto max-w-[1400px] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
          <p
            id="mega-proyectos-title"
            className="mb-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-hero-white/45"
          >
            Proyectos
          </p>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
            <Link
              href="#marcas"
              onClick={onClose}
              className="group rounded-2xl border border-hero-white/10 bg-hero-white/5 p-6 transition-colors hover:border-hero-white/20 hover:bg-hero-white/10"
            >
              <span className="block text-lg font-semibold text-hero-white group-hover:text-hero-white/95">
                Marcas con las que construimos
              </span>
              <span className="mt-2 block text-[13px] text-hero-white/50">
                Equipos y negocios donde el software ya está en operación real.
              </span>
            </Link>
            <a
              href={quoteHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="group rounded-2xl border border-hero-white/10 bg-hero-white/5 p-6 transition-colors hover:border-hero-white/20 hover:bg-hero-white/10"
            >
              <span className="block text-lg font-semibold text-hero-white group-hover:text-hero-white/95">
                Contanos tu proyecto
              </span>
              <span className="mt-2 block text-[13px] text-hero-white/50">
                Brief inicial por WhatsApp para ver si encajamos.
              </span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
