import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative flex min-h-0 flex-1 flex-col justify-center overflow-hidden border-b border-white/10 px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
      <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden>
        <div className="vhs-hero-root">
          <Image
            src="/hero.jpeg"
            alt=""
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="vhs-hero-chromatic" />
          <div className="vhs-hero-scanlines" />
          <div className="vhs-hero-vignette" />
          <div className="vhs-hero-noise" />
        </div>
      </div>
      <div
        className="absolute inset-0 z-[1] bg-platform-dark/62 backdrop-blur-[1px]"
        aria-hidden
      />
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="max-w-3xl">
          <p className="mb-3 text-[13px] font-medium uppercase tracking-wide text-white/75">
            Estudio de desarrollo de software
          </p>
          <h1 className="font-logo text-3xl font-bold leading-tight tracking-tight text-white drop-shadow-md sm:text-4xl md:text-5xl lg:text-6xl">
            Hacemos software.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/95 sm:text-lg">
            Somos un estudio de desarrollo: diseñamos y construimos productos
            digitales a medida para equipos y negocios que necesitan soluciones
            claras y sólidas.
          </p>
          <div className="mt-8">
            <a
              href="mailto:hola@programamos.st"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-ov-pink px-6 text-[15px] font-medium text-white shadow-sm transition-colors hover:bg-ov-pink-hover"
            >
              Hablemos
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
