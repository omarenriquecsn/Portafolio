"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { createPortal } from "react-dom";
import { FaPlay } from "react-icons/fa";

interface ProjectCardProps {
  title: string;
  codeUrl?: string;
  demoUrl?: string;
  image: string;
  video?: string;
  tech?: string[];
  caseUrl?: string;
}

export default function ProjectCard({
  title,
  codeUrl,
  demoUrl,
  image,
  video,
  tech,
  caseUrl,
}: ProjectCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="w-full max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative w-full aspect-video max-w-[768px] mx-auto">
          {/* Captura del proyecto: abre el video si existe */}
          {video ? (
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="absolute w-[47%] top-[30%] left-[46%] z-10 h-[41%] group"
              aria-label={`Ver demo de ${title}`}
            >
              <Image
                src={image}
                alt={title}
                fill
                className="absolute right-11 z-1 w-full h-full rounded object-cover object-top transition-transform group-hover:scale-105"
              />
              <span className="absolute inset-0 z-20 flex items-center justify-center">
                <span className="flex items-center gap-2 rounded-full bg-black/70 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition group-hover:bg-black/85">
                  <FaPlay size={13} /> Ver demo
                </span>
              </span>
            </button>
          ) : (
            <a
              className="absolute w-[47%] top-[30%] left-[46%] z-10 h-[41%]"
              href={demoUrl || image}
              target="_blank"
              rel="noreferrer"
            >
              <Image
                src={image}
                alt={title}
                fill
                className="absolute right-11 z-1 w-full h-full rounded object-cover object-top transition-transform hover:scale-105"
              />
            </a>
          )}

          <Image src="/Dual-screen.png" alt="compus" fill className="z-0" priority={false} />

          {codeUrl && (
            <a
              className="absolute left-[8%] top-[14%] z-10 h-[63%] w-[33%]"
              href={codeUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Código de ${title}`}
            />
          )}

          {codeUrl && (
            <a
              href={codeUrl}
              className="absolute top-[10%] left-[5%] sm:left-[8%] z-10 text-xs sm:text-sm md:text-base text-neon bg-gray-800 rounded px-2 py-1 rotate-[-12deg]"
              target="_blank"
              rel="noreferrer"
            >
              <span>{`<Código/>`}</span>
            </a>
          )}

          {demoUrl && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noreferrer"
              className="absolute top-[13%] right-[10%] sm:right-[25%] z-10 underline decoration-white text-xs sm:text-sm md:text-base text-neon"
            >
              Visita el sitio web
            </a>
          )}
        </div>

        <div className="mt-3 text-center">
          <h3 className="text-base sm:text-lg font-semibold text-neon">{title}</h3>
          {tech && tech.length > 0 && (
            <p className="text-[11px] sm:text-xs text-zinc-400">
              {tech.join(" · ")}
            </p>
          )}
          {video && (
            <p className="text-[11px] text-zinc-500">Demo en video</p>
          )}
          {caseUrl && (
            <Link
              href={caseUrl}
              className="mt-1 inline-block text-[11px] sm:text-xs text-neon underline decoration-neon/40 hover:decoration-neon"
            >
              Ver caso completo →
            </Link>
          )}
        </div>
      </div>

      {open &&
        video &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`Demo de ${title}`}
          >
            <div
              className="w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <video
                src={video}
                controls
                autoPlay
                playsInline
                className="w-full rounded-xl shadow-2xl"
              />
              <div className="mt-3 flex items-center justify-between gap-4">
                <p className="text-sm text-white/80">{title}</p>
                <div className="flex items-center gap-2">
                  {caseUrl && (
                    <Link
                      href={caseUrl}
                      className="rounded-lg bg-white/10 px-4 py-2 text-sm text-white hover:bg-white/20"
                    >
                      Ver caso completo
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="rounded-lg bg-white/10 px-4 py-2 text-sm text-white hover:bg-white/20"
                  >
                    Cerrar
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
