import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

const BRANDS = [
  { name: "Proyecto propio", logo: "/1.png" },
  { name: "Fundease", logo: "/2.PNG" },
  { name: "Aleya", logo: "/3.jpeg" },
  { name: "Torocell 4H", logo: "/4.jpg" },
  { name: "Torocell Sahagún", logo: "/5.webp" },
  { name: "Zonat", logo: "/6.jpeg" },
  { name: "Rogerbox", logo: "/7.png" },
] as const;

/**
 * Segunda sección: negro mate, marcas con las que se ha construido.
 */
export default function BrandsMatte() {
  const loop = [...BRANDS, ...BRANDS];

  return (
    <section
      id="marcas"
      className="relative overflow-hidden border-t border-hero-white/10 bg-hero-black py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 text-center sm:px-8 lg:px-10">
        <ScrollReveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-hero-white/45">
            Confianza y operación real
          </p>
          <h2 className="font-hero-logo mt-5 text-[clamp(1.75rem,4vw,2.75rem)] font-semibold leading-tight tracking-[-0.03em] text-hero-white">
            Marcas y equipos con los que construimos
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-hero-white/65 sm:text-lg">
            No son logos de relleno: son negocios y líneas de producto donde el
            software ya está en el día a día.
          </p>
        </ScrollReveal>
      </div>

      <ScrollReveal className="relative mt-14 w-full sm:mt-16" variant="fade">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-hero-black to-transparent sm:w-28 md:w-36" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-hero-black to-transparent sm:w-28 md:w-36" />

        <div className="animate-clients-marquee flex w-max items-center gap-x-8 pr-8 sm:gap-x-10 sm:pr-10 md:gap-x-12 md:pr-12 lg:gap-x-14 lg:pr-14">
          {loop.map(({ name, logo }, i) => (
            <div
              key={`${name}-${i}`}
              className="flex shrink-0 flex-col items-center"
              title={name}
            >
              <div className="relative h-24 w-24 overflow-hidden rounded-full border border-hero-white/10 bg-hero-white/[0.05] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)] sm:h-28 sm:w-28 md:h-32 md:w-32 lg:h-36 lg:w-36">
                <Image
                  src={logo}
                  alt={name}
                  fill
                  sizes="(max-width: 640px) 96px, (max-width: 768px) 112px, (max-width: 1024px) 128px, 144px"
                  className="object-cover object-center grayscale"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      </ScrollReveal>
    </section>
  );
}
