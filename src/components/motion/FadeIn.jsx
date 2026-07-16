import { motion } from "framer-motion";
import { fadeUp } from "./variants";

/**
 * FadeIn — wrapper de animación de entrada.
 *
 * once: false → la animación se repite cada vez que el elemento
 * entra al viewport (al hacer scroll hacia arriba y volver a bajar).
 *
 * Para ajustar:
 *   delay  → retraso en segundos antes de animar
 *   amount → porcentaje del elemento visible para disparar (0–1)
 */
export default function FadeIn({
  children,
  variants = fadeUp,
  delay = 0,
  className = "",
  as = "div",
  amount = 0.1,
  style = {},
}) {
  const MotionTag = motion[as] ?? motion.div;

  const patchedVariants = {
    hidden: variants.hidden,
    visible: {
      ...variants.visible,
      transition: {
        ...variants.visible?.transition,
        delay,
      },
    },
  };

  return (
    <MotionTag
      className={className}
      style={style}
      variants={patchedVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount }}
    >
      {children}
    </MotionTag>
  );
}
