export type Demo = {
  slug: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  video: string;
  poster: string;
  ogImage: string;
  duration: string;
  role: string;
  year: string;
  stack: string[];
  problem: string;
  built: string[];
  result: string;
  challenges: string[];
};

export const demos: Demo[] = [
  {
    slug: "sumichem",
    eyebrow: "Sistema en producción",
    title: "Sumichem CRM",
    subtitle:
      "CRM de ventas para una distribuidora de químicos: pipeline, pedidos, inventario por lotes y cotizaciones.",
    video: "/videos/sumichem-highlight.mp4",
    poster: "/proyectos/sumichem.jpg",
    ogImage: "/proyectos/og-sumichem.jpg",
    duration: "2:15",
    role: "Diseño, backend, frontend, base de datos y despliegue",
    year: "2025 — actualidad",
    stack: [
      "Node.js",
      "TypeScript",
      "Express 5",
      "TypeORM",
      "PostgreSQL",
      "React",
      "Vite",
      "Supabase",
      "Docker",
    ],
    problem:
      "El equipo de ventas trabajaba con hojas de cálculo separadas: pedidos en una, inventario en otra y cotizaciones armadas a mano. Cada venta obligaba a revisar stock, recalcular impuestos y volver a escribir el pedido. Los errores aparecían al facturar.",
    built: [
      "Pipeline de oportunidades con etapas, responsables y seguimiento por vendedor.",
      "Pedidos con impuestos, doble moneda (USD/BS), transporte y evidencia en PDF.",
      "Inventario por lotes con FIFO, devoluciones y kardex de cada movimiento.",
      "Cotizaciones y listas de precios en PDF generadas desde el mismo pedido.",
      "Leads de Instagram y WhatsApp con asignación por zona, SLA de 12 h y reasignación automática.",
      "Tickets, metas por vendedor, analítica y exportación a Excel.",
      "Roles admin/vendedor, PWA con notificaciones push, biometría WebAuthn y respaldo diario.",
    ],
    result:
      "El CRM está en producción y lo usa a diario el equipo comercial. Pedidos, stock y cotizaciones salen del mismo sistema, así que el dato que ve el vendedor es el que se factura.",
    challenges: [
      "Stock consistente: pedidos, devoluciones y lotes se mueven dentro de una transacción; si una parte falla, no queda inventario a medias.",
      "Webhook de WhatsApp idempotente: validación HMAC, deduplicación por message_id y control de estados.",
      "Identidad de usuario: separar el id de autenticación (Supabase) del id interno sin romper permisos.",
    ],
  },
  {
    slug: "rym",
    eyebrow: "Sistema en producción",
    title: "RYM — Gestión de repuestos",
    subtitle:
      "Inventario, facturación, kardex y catálogo público para una tienda de repuestos.",
    video: "/videos/rym-demo.mp4",
    poster: "/proyectos/rym.jpg",
    ogImage: "/proyectos/og-rym.jpg",
    duration: "1:26",
    role: "Diseño, backend, frontend, base de datos, despliegue y soporte",
    year: "2025 — actualidad",
    stack: ["Node.js", "React", "PostgreSQL", "Linux", "Nginx", "Systemd"],
    problem:
      "La tienda controlaba el inventario en cuadernos y hojas de cálculo. No había forma de saber qué se movió, cuándo ni por qué, y facturar tomaba demasiado tiempo en mostrador.",
    built: [
      "Inventario con alta de productos por código de barras y búsqueda rápida en mostrador.",
      "Kardex: cada entrada, salida y ajuste queda registrado con su motivo.",
      "Facturación, notas de entrega y notas de crédito.",
      "Caja rápida para vender sin salir del listado de productos.",
      "Catálogo público con los productos disponibles.",
      "Despliegue en un VPS Linux (Webdock) pagado por el cliente, con nginx y systemd.",
    ],
    result:
      "El sistema corre en producción sobre un VPS que paga el cliente. El inventario dejó de depender de un cuaderno: cada movimiento queda en el kardex y la facturación sale del mismo lugar.",
    challenges: [
      "Operación en mostrador: la caja rápida tiene que responder en segundos, con teclado y lector de códigos.",
      "Trazabilidad: el kardex obliga a que todo movimiento sea explicable, incluso los ajustes manuales.",
      "Infraestructura propia: despliegue, respaldos y actualizaciones sin ventanas de mantenimiento largas.",
    ],
  },
];

export function getDemo(slug: string) {
  return demos.find((d) => d.slug === slug);
}
