"use client";

import {
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

type Variant = "fade-up" | "fade" | "scale-in";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  /** Retraso en ms tras entrar en vista (útil para escalonado) */
  delayMs?: number;
  variant?: Variant;
};

const variantClass: Record<Variant, string> = {
  "fade-up": "scroll-reveal-up",
  fade: "scroll-reveal-fade",
  "scale-in": "scroll-reveal-scale",
};

/**
 * Entrada suave al hacer scroll (respeta prefers-reduced-motion).
 */
export default function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
  variant = "fade-up",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    let timeoutId: number | undefined;
    let io: IntersectionObserver | null = null;

    /** Móvil/tablet: viewports bajos + IO más exigente; umbral y margen relajados para que dispare bien. */
    const observerOptions = (): IntersectionObserverInit => {
      const narrow = window.matchMedia("(max-width: 1023px)").matches;
      return narrow
        ? { rootMargin: "0px 0px 12% 0px", threshold: 0 }
        : { rootMargin: "0px 0px -7% 0px", threshold: 0.06 };
    };

    const onIntersect: IntersectionObserverCallback = ([entry]) => {
      if (entry.isIntersecting) {
        if (timeoutId !== undefined) {
          clearTimeout(timeoutId);
          timeoutId = undefined;
        }
        if (delayMs > 0) {
          timeoutId = window.setTimeout(() => setVisible(true), delayMs);
        } else {
          setVisible(true);
        }
      } else {
        if (timeoutId !== undefined) {
          clearTimeout(timeoutId);
          timeoutId = undefined;
        }
        setVisible(false);
      }
    };

    const attach = () => {
      if (io) {
        io.disconnect();
        io = null;
      }
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId);
        timeoutId = undefined;
      }
      io = new IntersectionObserver(onIntersect, observerOptions());
      io.observe(el);
    };

    attach();

    const mqNarrow = window.matchMedia("(max-width: 1023px)");
    const onLayoutModeChange = () => attach();
    mqNarrow.addEventListener("change", onLayoutModeChange);

    let orientTimer: number | undefined;
    const onOrientationChange = () => {
      if (orientTimer !== undefined) window.clearTimeout(orientTimer);
      orientTimer = window.setTimeout(() => attach(), 150);
    };
    window.addEventListener("orientationchange", onOrientationChange);

    return () => {
      mqNarrow.removeEventListener("change", onLayoutModeChange);
      window.removeEventListener("orientationchange", onOrientationChange);
      if (orientTimer !== undefined) window.clearTimeout(orientTimer);
      io?.disconnect();
      if (timeoutId !== undefined) clearTimeout(timeoutId);
    };
  }, [delayMs]);

  return (
    <div
      ref={ref}
      className={`${variantClass[variant]} ${
        visible ? "scroll-reveal-visible" : ""
      } ${className}`.trim()}
    >
      {children}
    </div>
  );
}
