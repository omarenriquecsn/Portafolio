import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { demos, getDemo } from "@/data/demos";

const BASE = "https://portafolio-omarcontreras-projects.vercel.app";

export function generateStaticParams() {
  return demos.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const demo = getDemo(slug);
  if (!demo) return {};

  const url = `${BASE}/demos/${demo.slug}`;
  const title = `${demo.title} — demo en video`;

  return {
    title: `${title} | Omar Contreras`,
    description: demo.subtitle,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: "Omar Contreras",
      locale: "es_VE",
      title,
      description: demo.subtitle,
      images: [
        {
          url: `${BASE}${demo.ogImage}`,
          width: 1200,
          height: 630,
          alt: demo.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: demo.subtitle,
      images: [`${BASE}${demo.ogImage}`],
    },
  };
}

export default async function DemoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const demo = getDemo(slug);
  if (!demo) notFound();

  const others = demos.filter((d) => d.slug !== demo.slug);

  return (
    <main className="min-h-screen bg-[#43454D] pt-24 md:pt-20 pb-20">
      <div className="mx-auto w-full max-w-3xl px-6">
        <Link
          href="/#projects"
          className="inline-block mb-8 text-sm text-zinc-400 hover:text-neon transition-colors"
        >
          ← Volver al portafolio
        </Link>

        <p className="text-xs uppercase tracking-[0.15em] text-neon mb-3">
          {demo.eyebrow}
        </p>
        <h1 className="text-3xl md:text-5xl text-neon mb-4">{demo.title}</h1>
        <p className="text-zinc-200 text-lg md:text-xl max-w-2xl mb-6">
          {demo.subtitle}
        </p>

        <div className="flex flex-wrap gap-2 mb-10">
          {demo.stack.map((t) => (
            <span
              key={t}
              className="rounded-full bg-white/10 px-3 py-1 text-xs text-zinc-100"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="rounded-2xl overflow-hidden border border-white/20 bg-black/40 mb-4">
          <video
            className="w-full h-auto"
            src={demo.video}
            poster={demo.poster}
            controls
            playsInline
            preload="metadata"
          >
            Tu navegador no soporta video HTML5.
          </video>
        </div>
        <p className="text-xs text-zinc-400 mb-10">
          Duración {demo.duration} · Video del sistema en funcionamiento. No se
          expone información interna ni datos personales del cliente.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 mb-12 text-sm">
          <div className="rounded-xl bg-black/25 p-4">
            <p className="text-neon text-xs uppercase tracking-widest mb-1">Rol</p>
            <p className="text-zinc-200">{demo.role}</p>
          </div>
          <div className="rounded-xl bg-black/25 p-4">
            <p className="text-neon text-xs uppercase tracking-widest mb-1">
              Periodo
            </p>
            <p className="text-zinc-200">{demo.year}</p>
          </div>
        </div>

        <section className="mb-10">
          <h2 className="text-neon text-xl mb-3">El problema</h2>
          <p className="text-zinc-200 leading-relaxed">{demo.problem}</p>
        </section>

        <section className="mb-10">
          <h2 className="text-neon text-xl mb-3">Qué construí</h2>
          <ul className="space-y-2">
            {demo.built.map((item) => (
              <li key={item} className="flex gap-3 text-zinc-200 leading-relaxed">
                <span className="text-neon shrink-0">▸</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-neon text-xl mb-3">Resultado</h2>
          <p className="text-zinc-200 leading-relaxed">{demo.result}</p>
        </section>

        <section className="mb-12">
          <h2 className="text-neon text-xl mb-3">Retos técnicos</h2>
          <ul className="space-y-2">
            {demo.challenges.map((item) => (
              <li key={item} className="flex gap-3 text-zinc-200 leading-relaxed">
                <span className="text-neon shrink-0">▸</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="rounded-xl border-l-2 border-neon bg-black/25 p-4 mb-12">
          <p className="text-sm text-zinc-300 leading-relaxed">
            <strong className="text-zinc-100">Sobre los datos:</strong> los videos
            muestran el sistema en funcionamiento. El código y los datos internos
            del cliente son privados.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/#projects"
            className="rounded-full bg-neon px-5 py-2 text-sm font-medium text-[#1A1E23] hover:opacity-90 transition-opacity"
          >
            Ver todos los proyectos
          </Link>
          <a
            href="/Omar-Contreras-CV.pdf"
            className="rounded-full border border-white/30 px-5 py-2 text-sm text-zinc-100 hover:border-neon hover:text-neon transition-colors"
          >
            Descargar CV
          </a>
          <a
            href="mailto:omarenriquecs@gmail.com"
            className="rounded-full border border-white/30 px-5 py-2 text-sm text-zinc-100 hover:border-neon hover:text-neon transition-colors"
          >
            Escribirme
          </a>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8">
          <p className="text-xs uppercase tracking-widest text-zinc-400 mb-3">
            Otro demo
          </p>
          {others.map((o) => (
            <Link
              key={o.slug}
              href={`/demos/${o.slug}`}
              className="text-zinc-100 hover:text-neon transition-colors"
            >
              {o.title} →
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
