# Portafolio — Omar Contreras

Sitio personal de una página con presentación, habilidades, proyectos y formulario de contacto. Construido con Next.js 15 (App Router) y Tailwind CSS 4.

## Secciones

- **Hero** — presentación y enlaces.
- **Sobre mí** — trayectoria y enfoque.
- **Habilidades** — stack técnico.
- **Proyectos** — tarjetas con descripción, tecnologías, repo y demo.
- **Contacto** — formulario con EmailJS.

## Stack

Next.js 15 · React 19 · TypeScript · Tailwind CSS 4 · React Hook Form · EmailJS

## Estructura

```
src/
├── app/            # layout, page y estilos globales
├── sections/       # Hero, About, Skills, Projects, Contact
├── components/     # Navbar y UI
├── data/           # proyectos
├── config/         # datos del sitio (nombre, bio, redes)
└── hooks/          # scrollspy
```

## Puesta en marcha

```bash
npm install
npm run dev      # http://localhost:3000
```

Producción:

```bash
npm run build
npm start
```

## Configuración

- Datos personales y redes: `src/config/site.config.ts`
- Proyectos: `src/data/proyects.ts`
- Credenciales de EmailJS: variables de entorno `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` y `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`.

## Deploy

Compatible con Vercel:

```bash
npx vercel
```

## Capturas

<!-- Agrega imágenes en public/capturas/ y enlázalas aquí -->

## Autor

**Omar Contreras** — [GitHub](https://github.com/omarenriquecsn) · [LinkedIn](https://linkedin.com/in/omarenriquecs)
