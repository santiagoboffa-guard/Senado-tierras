import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Fraunces, IBM_Plex_Mono, Montserrat } from "next/font/google";
import { cn } from "@/lib/utils";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-ibm",
  display: "swap",
});

export const metadata: Metadata = {
  title: "La tierra no está en venta — campaña Senado",
  description:
    "Escribile a senadores contra la Ley de Inviolabilidad de la Propiedad Privada. Mapa de extranjerización de tierras y mensajes listos desde tu casilla.",
  openGraph: {
    title: "La tierra argentina no está en venta.",
    description:
      "Este jueves el Senado vota. Elegí un senador o senadora y mandale el mensaje desde tu casilla.",
    locale: "es_AR",
    type: "website",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "No se vende",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#6EB5E0",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={cn(
        montserrat.variable,
        fraunces.variable,
        ibmPlexMono.variable,
        "font-sans",
      )}
    >
      <body>{children}</body>
    </html>
  );
}
