import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Cerrajero en Córdoba 24hs a domicilio | Cerrajería Pérez",
    template: "%s | Cerrajería Pérez",
  },
  description:
    "Cerrajero en Córdoba Capital: aperturas de urgencia 24hs en casas, comercios y autos, copias de llaves y cambio de cerraduras. Llamanos o escribinos por WhatsApp.",
  metadataBase: new URL("https://www.cerrajeriaperez.com.ar"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Cerrajero en Córdoba 24hs a domicilio | Cerrajería Pérez",
    description:
      "Aperturas de urgencia 24hs, copias de llaves y cambio de cerraduras en Córdoba Capital. Llamanos o escribinos por WhatsApp.",
    url: "https://www.cerrajeriaperez.com.ar",
    siteName: "Cerrajería Pérez",
    locale: "es_AR",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" data-scroll-behavior="smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
