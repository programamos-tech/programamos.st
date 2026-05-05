"use client";

import Image from "next/image";
import { getWhatsappUrl } from "@/lib/site";

/**
 * Acceso fijo a WhatsApp (300… · +57): marca + globo de texto.
 */
export default function WhatsAppFab() {
  const href = getWhatsappUrl(
    "Hola Programamos, estoy interesado en un proyecto con ustedes.",
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-6 right-5 z-40 flex max-w-[calc(100vw-2.5rem)] items-center gap-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hero-white sm:bottom-8 sm:right-8"
      aria-label="WhatsApp: hablemos de tu proyecto con Programamos"
    >
      <span className="relative mr-1.5 max-w-[min(14rem,calc(100vw-7rem))] rounded-2xl border border-hero-white/30 bg-hero-black/90 px-3.5 py-2.5 text-left text-[13px] font-medium leading-snug text-hero-white shadow-[0_12px_40px_-8px_rgba(19,20,19,0.65)] backdrop-blur-md transition-[border-color,box-shadow] duration-200 group-hover:border-hero-white/45 group-hover:shadow-[0_16px_48px_-8px_rgba(19,20,19,0.75)] sm:mr-2 sm:max-w-[15rem] sm:px-4 sm:text-sm">
        Hablemos de tu proyecto acá
        <span
          className="absolute left-full top-1/2 z-0 -translate-y-1/2 border-y-[9px] border-l-[11px] border-y-transparent border-l-hero-black/90"
          aria-hidden
        />
      </span>

      <span className="relative z-[1] flex h-14 w-14 shrink-0 overflow-hidden rounded-full bg-hero-black shadow-[0_12px_40px_-8px_rgba(19,20,19,0.65)] transition-[transform,box-shadow] duration-200 group-hover:scale-[1.05] group-hover:shadow-[0_16px_48px_-8px_rgba(19,20,19,0.75)] group-active:scale-[0.98]">
        <Image
          src="/brain.png"
          alt=""
          fill
          className="-scale-x-100 object-cover"
          sizes="56px"
        />
      </span>
    </a>
  );
}
