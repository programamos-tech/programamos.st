import type { Metadata, Viewport } from "next";
import { Inter, Kalam, Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600"],
});

/** Tipografía “marcador / pizarra” para el mapa de proceso */
const kalam = Kalam({
  variable: "--font-kalam",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: {
    default:
      "Programamos · Estudio de diseño y desarrollo de software a la medida",
    template: "%s · Programamos",
  },
  description:
    "Diseñamos y construimos productos digitales: sitios web, plataformas, tiendas en línea y sistemas de gestión. Base en Colombia; proyecto remoto para equipos en cualquier lugar.",
  icons: {
    icon: [{ url: "/brain.png", type: "image/png", sizes: "any" }],
    apple: "/brain.png",
    shortcut: "/brain.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#131413",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${outfit.variable} ${plusJakarta.variable} ${kalam.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}
