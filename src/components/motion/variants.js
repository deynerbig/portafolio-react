/**
 * variants.js — Configuración central de animaciones Framer Motion
 *
 * Para ajustar velocidad/suavidad/distancia, edita estos valores:
 *   duration  → velocidad (segundos). Más alto = más lento
 *   ease      → curva de aceleración. "easeOut" es suave y natural
 *   y         → distancia vertical de entrada (px). Más alto = más movimiento
 *   scale     → escala inicial. 0.96 = muy sutil, 0.9 = más notorio
 */

// ── Transición base estilo Apple ─────────────────────────────
export const SPRING = {
  type: "spring",
  stiffness: 60,
  damping: 20,
  mass: 1,
};

export const EASE = {
  duration: 0.65,
  ease: [0.16, 1, 0.3, 1], // ease-out exponencial — idéntico a Apple
};

// ── Variantes reutilizables ──────────────────────────────────

/** Fade + slide desde abajo — para títulos, párrafos, secciones */
export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: EASE,
  },
};

/** Fade + slide + escala sutil — para cards */
export const fadeScale = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: EASE,
  },
};

/** Fade simple — para elementos decorativos */
export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

/** Slide desde la izquierda */
export const fadeLeft = {
  hidden: { opacity: 0, x: -28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: EASE,
  },
};

/** Slide desde la derecha */
export const fadeRight = {
  hidden: { opacity: 0, x: 28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: EASE,
  },
};

/**
 * Contenedor con stagger — anima hijos en cascada
 * @param {number} stagger — delay entre cada hijo (segundos)
 */
export const staggerContainer = (stagger = 0.1) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren: 0.05,
    },
  },
});
