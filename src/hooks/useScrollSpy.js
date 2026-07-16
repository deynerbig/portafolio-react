import { useState, useEffect } from "react";

/**
 * Detecta qué sección está visible en el viewport.
 * Funciona tanto con scroll en <body> como en <main>.
 */
export function useScrollSpy(sectionIds) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] || "");

  useEffect(() => {
    const visibleMap = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleMap.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleMap.delete(entry.target.id);
          }
        });

        if (visibleMap.size > 0) {
          // La sección con mayor ratio visible es la activa
          let best = "";
          let bestRatio = 0;
          visibleMap.forEach((ratio, id) => {
            if (ratio > bestRatio) { bestRatio = ratio; best = id; }
          });
          if (best) setActiveSection(best);
        }
      },
      {
        // root: null = viewport (funciona con scroll en <main> también
        // porque IntersectionObserver observa visibilidad en el viewport)
        root: null,
        rootMargin: "-60px 0px -40% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeSection;
}
