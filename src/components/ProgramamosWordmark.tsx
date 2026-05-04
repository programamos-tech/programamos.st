"use client";

import { useLayoutEffect, useRef, useState } from "react";

const TARGET = "programamos";

const GLYPHS = "{}[]<>;/\\|=*&^%#`~_01".split("");

function pickGlyph() {
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]!;
}

/** Paleta del efecto código: amarillo, rojo, azul, verde, fucsia. */
function syntaxTokenClass(ch: string): string {
  switch (ch) {
    case "{":
    case "}":
    case "[":
    case "]":
    case "`":
      return "text-yellow-400";
    case ";":
    case ":":
    case "=":
      return "text-red-400";
    case "<":
    case ">":
    case "0":
    case "1":
      return "text-blue-400";
    case "/":
    case "\\":
      return "text-green-400";
    case "|":
    case "*":
    case "&":
    case "^":
    case "%":
    case "#":
    case "~":
    case "_":
      return "text-fuchsia-400";
    default:
      return "text-yellow-400";
  }
}

type ProgramamosWordmarkProps = {
  /** Si es true, solo se muestra el texto fijo (accesibilidad). */
  reduceMotion: boolean;
  className?: string;
};

/**
 * Wordmark con efecto “decode”: caracteres tipo código que convergen en «programamos».
 */
export default function ProgramamosWordmark({
  reduceMotion,
  className,
}: ProgramamosWordmarkProps) {
  /** Mismo HTML en servidor y primer render cliente (evita mismatch de hidratación). */
  const [chars, setChars] = useState<string[]>(() => TARGET.split(""));
  const cyclesRef = useRef<number[]>([]);
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const repeatRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useLayoutEffect(() => {
    if (reduceMotion) {
      setChars(TARGET.split(""));
      return;
    }

    const kickScramble = () => {
      cyclesRef.current = TARGET.split("").map((_, i) => 10 + i * 3);
      setChars(TARGET.split("").map(() => pickGlyph()));
    };

    const tick = () => {
      let anyActive = false;
      const next = TARGET.split("").map((targetChar, i) => {
        const left = cyclesRef.current[i] ?? 0;
        if (left <= 0) return targetChar;
        anyActive = true;
        cyclesRef.current[i] = left - 1;
        if (cyclesRef.current[i] === 0) return targetChar;
        return pickGlyph();
      });
      setChars(next);
      if (!anyActive && tickRef.current) {
        clearInterval(tickRef.current);
        tickRef.current = null;
      }
    };

    kickScramble();
    tickRef.current = setInterval(tick, 42);

    repeatRef.current = setInterval(() => {
      kickScramble();
      if (tickRef.current) clearInterval(tickRef.current);
      tickRef.current = setInterval(tick, 42);
    }, 9000);

    return () => {
      if (tickRef.current) clearInterval(tickRef.current);
      if (repeatRef.current) clearInterval(repeatRef.current);
    };
  }, [reduceMotion]);

  if (reduceMotion) {
    return (
      <span className={className} aria-hidden>
        {TARGET}
      </span>
    );
  }

  return (
    <span className={className} aria-hidden>
      {chars.map((ch, i) => {
        const settled = ch === TARGET[i];
        return (
          <span
            key={i}
            className={
              settled
                ? "inline-block"
                : `inline-block translate-y-px font-mono text-[0.82em] font-medium ${syntaxTokenClass(ch)} drop-shadow-[0_0_10px_rgba(255,255,255,0.14)]`
            }
          >
            {ch}
          </span>
        );
      })}
    </span>
  );
}
