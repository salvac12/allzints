import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import { esSeccionVisible } from "@/lib/catalog";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const conBolsos = esSeccionVisible("bolsos");

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "All Zints — Accesorios artesanales",
    template: "%s | All Zints",
  },
  description: conBolsos
    ? "Accesorios artesanales hechos a mano con telas étnicas y de tapicería. Bolsos, Zintas para móvil y más. Envío gratis en compras superiores a 50€."
    : "Zintas para móvil artesanales, hechas a mano con telas étnicas y de tapicería. Envío gratis en compras superiores a 50€.",
  keywords: [
    "accesorios artesanales",
    ...(conBolsos ? ["bolsos hechos a mano"] : []),
    "Zintas para móvil",
    "telas étnicas",
    "moda sostenible",
    "All Zints",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${playfair.variable} ${dmSans.variable} font-body antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
