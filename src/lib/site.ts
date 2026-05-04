/**
 * WhatsApp: por defecto `SITE.phoneE164` (Colombia). Opcional `NEXT_PUBLIC_WHATSAPP`
 * en .env.local solo números, sin +, para sobrescribir en otro entorno.
 */

export const SITE = {
  name: "Programamos Studio",
  shortName: "programamos",
  description:
    "Estudio de software. Construimos soluciones digitales a la medida: sitios web, sistemas de gestión y productos en línea.",
  email: "Programamos.st@gmail.com",
  /** Móvil / WhatsApp (Colombia) */
  phoneDisplay: "300 206 1711",
  phoneE164: "573002061711",
  location: "Sincelejo, Colombia",
} as const;

function digitsOnly(s: string) {
  return s.replace(/\D/g, "");
}

/** Siempre devuelve wa.me (número por defecto 573002061711 o el de env si es válido). */
export function getWhatsappUrl(prefill?: string): string {
  const envDigits = process.env.NEXT_PUBLIC_WHATSAPP
    ? digitsOnly(process.env.NEXT_PUBLIC_WHATSAPP)
    : "";
  const fallbackDigits = digitsOnly(SITE.phoneE164);
  const digits =
    envDigits.length >= 8 ? envDigits : fallbackDigits;
  const base = `https://wa.me/${digits}`;
  if (!prefill) return base;
  return `${base}?text=${encodeURIComponent(prefill)}`;
}

export const mailtoHref = `mailto:${SITE.email}?subject=${encodeURIComponent("Consulta · Programamos Studio")}`;
