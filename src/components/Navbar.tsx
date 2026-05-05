"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getWhatsappUrl } from "@/lib/site";
import MegaMenuAgencia from "@/components/MegaMenuAgencia";
import MegaMenuIndustrias from "@/components/MegaMenuIndustrias";
import MegaMenuProyectos from "@/components/MegaMenuProyectos";
import MegaMenuServices from "@/components/MegaMenuServices";

function ChevronDown({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden
    >
      <path
        fillRule="evenodd"
        d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.25a.75.75 0 01-1.06 0L5.25 8.29a.75.75 0 01.02-1.08z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const [agencyOpen, setAgencyOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const megaOpen =
    servicesOpen || industriesOpen || projectsOpen || agencyOpen;
  /** Mega abierto: barra más definida (sin pasar por modo claro) */
  const cinemaNav = megaOpen && !drawerOpen;
  /** Scroll o drawer: vidrio oscuro; nunca fondo blanco */
  const glassDark = cinemaNav || scrolled || drawerOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMegas = () => {
    setServicesOpen(false);
    setIndustriesOpen(false);
    setProjectsOpen(false);
    setAgencyOpen(false);
  };

  const whatsappHref = getWhatsappUrl(
    "Hola Programamos, estoy interesado en un proyecto con ustedes.",
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,box-shadow] duration-300 ${
        glassDark
          ? "bg-hero-black/80 shadow-[0_12px_48px_-12px_rgba(19,20,19,0.55)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav
        className="relative mx-auto flex min-h-[4.25rem] max-w-[1400px] items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:min-h-[4.6rem] lg:px-10 lg:py-3.5"
        aria-label="Principal"
      >
        <Link
          href="/"
          aria-label="Programamos, inicio"
          className="font-hero-logo relative z-10 inline-flex min-w-0 shrink-0 items-center justify-start gap-1 text-[clamp(1.1rem,2.65vw,1.55rem)] font-semibold leading-none tracking-[-0.03em] text-hero-white drop-shadow-[0_2px_14px_rgba(19,20,19,0.45)] transition-opacity hover:opacity-90"
          onClick={closeMegas}
        >
          <Image
            src="/brain.png"
            alt=""
            width={28}
            height={28}
            className="block h-[1em] w-[1em] shrink-0 self-center -scale-x-100 object-contain opacity-[0.92]"
            aria-hidden
            priority
          />
          <span className="inline-flex items-center leading-none">programamos</span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <div className="hidden items-center gap-1 lg:flex xl:gap-2">
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="mega-servicios"
              aria-haspopup="dialog"
              onClick={() => {
                setServicesOpen((v) => !v);
                setIndustriesOpen(false);
                setProjectsOpen(false);
                setAgencyOpen(false);
              }}
              className={`font-nav group flex items-center gap-0.5 rounded-lg px-3 py-2 text-[15px] font-medium tracking-[-0.03em] transition-colors xl:text-base ${
                servicesOpen
                  ? "bg-hero-white/15 text-hero-white"
                  : "text-hero-white hover:bg-hero-white/10"
              }`}
            >
              Servicios
              <ChevronDown
                className={`h-3.5 w-3.5 text-hero-white/45 transition-transform duration-200 group-hover:text-hero-white/70 ${servicesOpen ? "rotate-180" : ""}`}
              />
            </button>

            <button
              type="button"
              aria-expanded={industriesOpen}
              aria-controls="mega-industrias"
              aria-haspopup="dialog"
              onClick={() => {
                setIndustriesOpen((v) => !v);
                setServicesOpen(false);
                setProjectsOpen(false);
                setAgencyOpen(false);
              }}
              className={`font-nav group flex items-center gap-0.5 rounded-lg px-3 py-2 text-[15px] font-medium tracking-[-0.03em] transition-colors xl:text-base ${
                industriesOpen
                  ? "bg-hero-white/15 text-hero-white"
                  : "text-hero-white hover:bg-hero-white/10"
              }`}
            >
              Industrias
              <ChevronDown
                className={`h-3.5 w-3.5 text-hero-white/45 transition-transform duration-200 group-hover:text-hero-white/70 ${industriesOpen ? "rotate-180" : ""}`}
              />
            </button>

            <button
              type="button"
              aria-expanded={projectsOpen}
              aria-controls="mega-proyectos"
              aria-haspopup="dialog"
              onClick={() => {
                setProjectsOpen((v) => !v);
                setServicesOpen(false);
                setIndustriesOpen(false);
                setAgencyOpen(false);
              }}
              className={`font-nav group flex items-center gap-0.5 rounded-lg px-3 py-2 text-[15px] font-medium tracking-[-0.03em] transition-colors xl:text-base ${
                projectsOpen
                  ? "bg-hero-white/15 text-hero-white"
                  : "text-hero-white hover:bg-hero-white/10"
              }`}
            >
              Proyectos
              <ChevronDown
                className={`h-3.5 w-3.5 text-hero-white/45 transition-transform duration-200 group-hover:text-hero-white/70 ${projectsOpen ? "rotate-180" : ""}`}
              />
            </button>

            <button
              type="button"
              aria-expanded={agencyOpen}
              aria-controls="mega-agencia"
              aria-haspopup="dialog"
              onClick={() => {
                setAgencyOpen((v) => !v);
                setServicesOpen(false);
                setIndustriesOpen(false);
                setProjectsOpen(false);
              }}
              className={`font-nav group flex items-center gap-0.5 rounded-lg px-3 py-2 text-[15px] font-medium tracking-[-0.03em] transition-colors xl:text-base ${
                agencyOpen
                  ? "bg-hero-white/15 text-hero-white"
                  : "text-hero-white hover:bg-hero-white/10"
              }`}
            >
              Agencia
              <ChevronDown
                className={`h-3.5 w-3.5 text-hero-white/45 transition-transform duration-200 group-hover:text-hero-white/70 ${agencyOpen ? "rotate-180" : ""}`}
              />
            </button>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-nav hidden items-center gap-2 rounded-full border border-hero-white/35 bg-hero-white/10 px-4 py-2 text-[14px] font-semibold tracking-[-0.03em] text-hero-white backdrop-blur-sm transition-colors hover:border-hero-white/50 hover:bg-hero-white/15 md:inline-flex"
            onClick={() => {
              closeMegas();
              setDrawerOpen(false);
            }}
          >
            WhatsApp
            <span aria-hidden className="text-base leading-none">
              →
            </span>
          </a>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hero-white/45 bg-hero-black/10 text-hero-white backdrop-blur-sm lg:hidden"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav"
            onClick={() => {
              setDrawerOpen((v) => !v);
              closeMegas();
            }}
          >
            <span className="sr-only">Menú</span>
            <span className="flex flex-col gap-1.5" aria-hidden>
              <span
                className={`block h-0.5 w-5 rounded-full bg-hero-white transition-transform ${drawerOpen ? "translate-y-2 rotate-45" : ""}`}
              />
              <span
                className={`block h-0.5 w-5 rounded-full bg-hero-white transition-opacity ${drawerOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`block h-0.5 w-5 rounded-full bg-hero-white transition-transform ${drawerOpen ? "-translate-y-2 -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </nav>

      <MegaMenuServices
        open={servicesOpen}
        onClose={() => setServicesOpen(false)}
      />

      <MegaMenuIndustrias
        open={industriesOpen}
        onClose={() => setIndustriesOpen(false)}
      />

      <MegaMenuProyectos
        open={projectsOpen}
        onClose={() => setProjectsOpen(false)}
      />

      <MegaMenuAgencia
        open={agencyOpen}
        onClose={() => setAgencyOpen(false)}
      />

      <div
        id="mobile-nav"
        className={`border-t border-hero-white/10 bg-hero-black/95 backdrop-blur-xl lg:hidden ${drawerOpen ? "block" : "hidden"}`}
      >
        <div className="mx-auto flex max-w-[1400px] flex-col gap-1 px-5 py-5 sm:px-8">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-nav flex items-center justify-center rounded-xl border border-hero-white/25 bg-hero-white/[0.07] px-3 py-3.5 text-[17px] font-semibold tracking-[-0.03em] text-hero-white"
            onClick={() => setDrawerOpen(false)}
          >
            WhatsApp
          </a>
          <button
            type="button"
            className="font-nav flex items-center justify-between rounded-xl px-3 py-3.5 text-left text-[17px] font-medium tracking-[-0.03em] text-hero-white"
            onClick={() => {
              setDrawerOpen(false);
              setIndustriesOpen(false);
              setAgencyOpen(false);
              setProjectsOpen(false);
              setServicesOpen(true);
            }}
          >
            Servicios
            <ChevronDown className="h-4 w-4 text-hero-white/45" />
          </button>

          <button
            type="button"
            className="font-nav flex items-center justify-between rounded-xl px-3 py-3.5 text-left text-[17px] font-medium tracking-[-0.03em] text-hero-white"
            onClick={() => {
              setDrawerOpen(false);
              setServicesOpen(false);
              setAgencyOpen(false);
              setProjectsOpen(false);
              setIndustriesOpen(true);
            }}
          >
            Industrias
            <ChevronDown className="h-4 w-4 text-hero-white/45" />
          </button>

          <button
            type="button"
            className="font-nav flex items-center justify-between rounded-xl px-3 py-3.5 text-left text-[17px] font-medium tracking-[-0.03em] text-hero-white"
            onClick={() => {
              setDrawerOpen(false);
              setServicesOpen(false);
              setIndustriesOpen(false);
              setAgencyOpen(false);
              setProjectsOpen(true);
            }}
          >
            Proyectos
            <ChevronDown className="h-4 w-4 text-hero-white/45" />
          </button>

          <button
            type="button"
            className="font-nav flex items-center justify-between rounded-xl px-3 py-3.5 text-left text-[17px] font-medium tracking-[-0.03em] text-hero-white"
            onClick={() => {
              setDrawerOpen(false);
              setServicesOpen(false);
              setIndustriesOpen(false);
              setProjectsOpen(false);
              setAgencyOpen(true);
            }}
          >
            Agencia
            <ChevronDown className="h-4 w-4 text-hero-white/45" />
          </button>
        </div>
      </div>
    </header>
  );
}
