// hooks/useScrollSpy.ts

import { useEffect, useState } from "react";

export function useScrollSpy() {
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section[id]")
    );
    if (sections.length === 0) return;

    let frame = 0;

    const update = () => {
      frame = 0;

      // Punto de referencia: 40% de la altura del viewport. La sección activa
      // es la última que ya pasó ese punto.
      const marker = window.scrollY + window.innerHeight * 0.4;
      let current = sections[0].id;

      for (const section of sections) {
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = section.id;
      }

      // Al llegar al final de la página, marcar siempre la última sección.
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atBottom) current = sections[sections.length - 1].id;

      setActiveId((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return activeId;
}
