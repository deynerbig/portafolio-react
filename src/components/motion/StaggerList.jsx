import { motion } from "framer-motion";
import { staggerContainer, fadeScale } from "./variants";

/**
 * StaggerList — anima una lista de hijos en cascada.
 * Usa whileInView con once:true para que nunca parpadee.
 */
export default function StaggerList({
  children,
  stagger = 0.09,
  childVariants = fadeScale,
  className = "",
  as = "div",
}) {
  const ContainerTag = motion[as] ?? motion.div;

  return (
    <ContainerTag
      className={className}
      variants={staggerContainer(stagger)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
    >
      {Array.isArray(children)
        ? children.map((child, i) => (
            <motion.div key={i} variants={childVariants} style={{ display: "contents" }}>
              {child}
            </motion.div>
          ))
        : (
          <motion.div variants={childVariants} style={{ display: "contents" }}>
            {children}
          </motion.div>
        )
      }
    </ContainerTag>
  );
}
