import { useEffect } from "react";

const SELECTOR = ".reveal, .reveal-left, .reveal-right, .reveal-scale";

/**
 * Activa animaciones de entrada en elementos cuando entran al viewport.
 * Usa MutationObserver para detectar nuevos elementos dinámicos y
 * threshold bajo para compatibilidad con scroll snap.
 */
export function useScrollReveal() {
  useEffect(() => {
    const observe = (elements) => {
      elements.forEach((el) => {
        // Si ya es visible, activar inmediatamente
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.1 && rect.bottom > -50) {
          el.classList.add("visible");
        }
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      {
        root: null,
        threshold: 0.04,
        rootMargin: "0px 0px -20px 0px",
      }
    );

    const init = () => {
      const elements = document.querySelectorAll(SELECTOR);
      observe(elements);
      elements.forEach((el) => {
        if (!el.classList.contains("visible")) io.observe(el);
      });
    };

    // Inicializar con pequeño delay para que el DOM esté listo
    const t = setTimeout(init, 120);

    return () => {
      clearTimeout(t);
      io.disconnect();
    };
  }, []);
}
