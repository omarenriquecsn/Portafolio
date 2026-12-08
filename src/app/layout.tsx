import Navbar from "@/components/Navbar";
import "./globals.css";
import type { Metadata } from "next";
import { fontUbuntu } from "@/lib/fonts";

export const metadata: Metadata = {
  metadataBase: new URL("https://portafolio-omarcontreras-projects.vercel.app"),
  title: "Omar Contreras | Desarrollador Backend",
  description:
    "Desarrollador backend con dos sistemas en producción: un CRM de ventas y un gestor de repuestos. Node.js, TypeScript, PostgreSQL y React.",
  openGraph: {
    type: "website",
    locale: "es_VE",
    url: "/",
    siteName: "Omar Contreras",
    title: "Omar Contreras | Desarrollador Backend",
    description:
      "Dos sistemas en producción: un CRM de ventas y un gestor de repuestos. Node.js, TypeScript, PostgreSQL y React.",
    images: [
      {
        url: "/proyectos/og-portafolio.jpg",
        width: 1200,
        height: 630,
        alt: "Omar Contreras — Desarrollador Backend",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Omar Contreras | Desarrollador Backend",
    description:
      "Dos sistemas en producción: un CRM de ventas y un gestor de repuestos.",
    images: ["/proyectos/og-portafolio.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={` ${fontUbuntu.className} min-h-screen bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100`}>
      <Navbar />
        {children}
      </body>
    </html>
  );
}
