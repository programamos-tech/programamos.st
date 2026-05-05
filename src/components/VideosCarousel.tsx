"use client";

import ScrollReveal from "@/components/ScrollReveal";

type InstagramItem = {
  embedSrc: string;
  title: string;
};

const INSTAGRAM_ITEMS: InstagramItem[] = [
  {
    embedSrc: "https://www.instagram.com/reel/DXedmIzjnYS/embed/",
    title: "Reel 1",
  },
  {
    embedSrc: "https://www.instagram.com/p/DXQIaMUDtIy/embed/",
    title: "Post 2",
  },
  {
    embedSrc: "https://www.instagram.com/reel/DXfjfTUDpts/embed/",
    title: "Reel 3",
  },
];

export default function VideosCarousel() {
  return (
    <section
      id="videos"
      className="relative border-t border-hero-white/10 bg-hero-black py-20 sm:py-24"
      aria-labelledby="videos-heading"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <h2 id="videos-heading" className="sr-only">
          Publicaciones de Instagram
        </h2>

        <ScrollReveal variant="fade">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {INSTAGRAM_ITEMS.map((item) => (
              <div
                key={item.embedSrc}
                className="overflow-hidden rounded-2xl border border-hero-white/15 bg-hero-black"
              >
                {/*
                  Instagram mete franjas tipo “barra” arriba/abajo en el embed.
                  Recortamos con overflow + iframe más alto y desplazado (solo el marco, el post sigue siendo el oficial).
                */}
                <div className="relative mx-auto aspect-[9/16] w-full max-h-[min(72vh,640px)] overflow-hidden">
                  <iframe
                    src={item.embedSrc}
                    className="pointer-events-auto absolute left-1/2 top-1/2 block h-[118%] min-h-[520px] w-full min-w-full -translate-x-1/2 -translate-y-1/2 border-0 sm:h-[122%] sm:min-h-[560px]"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    title={`Instagram ${item.title}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
