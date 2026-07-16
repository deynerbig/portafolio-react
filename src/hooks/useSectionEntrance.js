import { useEffect } from "react";

/**
 * Añade "section--entered" cuando una sección entra al viewport.
 * Usa threshold bajo (0.05) para que funcione bien con scroll snap,
 * donde la sección puede aparecer de golpe.
 */
export function useSectionEntrance() {
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]:not(#inicio)");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("section--entered");
          } else {
            // Solo quitar si está completamente fuera
            if (entry.intersectionRatio === 0) {
              entry.target.classList.remove("section--entered");
            }
          }
        });
      },
      {
        root: null,
        threshold: [0, 0.05, 0.1],
        rootMargin: "0px 0px 0px 0px",
      }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);
}
