"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MdApps, MdPerson, MdComputer, MdEmail } from "react-icons/md";
import { FaCode } from "react-icons/fa";
import { useScrollSpy } from "@/hooks/useScrollSpy";

export default function Navbar() {
  const activeId = useScrollSpy();
  const pathname = usePathname();

  const links = [
    { id: "hero", label: "Inicio", icon: <MdApps /> },
    { id: "about", label: "Sobre mí", icon: <MdPerson /> },
    { id: "skills", label: "Habilidades", icon: <FaCode /> },
    { id: "projects", label: "Proyectos", icon: <MdComputer /> },
    { id: "contact", label: "Contacto", icon: <MdEmail /> },
  ];

  // Las páginas de caso (/demos/...) son de lectura: sin menú flotante.
  if (pathname?.startsWith("/demos")) return null;

  return (
    <nav
      aria-label="Navegación principal"
      className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 flex-row items-center gap-5 rounded-full border border-white bg-[#1A1E23] p-4 text-white shadow-md md:bottom-auto md:left-6 md:top-6 md:flex-col md:translate-x-0 md:gap-6"
    >
      {links.map(({ id, label, icon }) => (
        <Link
          key={id}
          href={`#${id}`}
          scroll={true}
          aria-label={label}
          aria-current={activeId === id ? "true" : undefined}
          className={`text-xl transition-colors duration-300 md:text-base ${
            activeId === id ? "text-neon" : "text-white hover:text-neon"
          }`}
        >
          {icon}
        </Link>
      ))}
    </nav>
  );
}
