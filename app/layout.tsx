import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const poppins = localFont({
  variable: "--poppins",
  display: "swap",
  src: [
    { path: "../public/fuentes/poppins-latin-400-normal.woff2", weight: "400" },
    { path: "../public/fuentes/poppins-latin-500-normal.woff2", weight: "500" },
    { path: "../public/fuentes/poppins-latin-600-normal.woff2", weight: "600" },
  ],
});

const spaceMono = localFont({
  variable: "--space-mono",
  display: "swap",
  src: [
    { path: "../public/fuentes/space-mono-latin-400-normal.woff2", weight: "400" },
    { path: "../public/fuentes/space-mono-latin-700-normal.woff2", weight: "700" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dreviasolutions.com"),
  title: "Drevia Solutions | Páginas web, tiendas y sistemas en Puebla",
  description:
    "Agencia de desarrollo de software en Puebla. Hacemos páginas web, tiendas en línea, chatbots, apps, CRM y sistemas a la medida. Cotiza por WhatsApp.",
  openGraph: { type: "website", url: "./", siteName: "Drevia Solutions", locale: "es_MX" },
};

export const viewport: Viewport = { themeColor: "#001A33" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${poppins.variable} ${spaceMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
