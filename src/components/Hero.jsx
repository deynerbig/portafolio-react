import { motion } from "framer-motion";
import { fadeUp, fadeIn, fadeScale, EASE } from "./motion/variants";
import "./Hero.css";

// Variante especial para el Hero — entra desde el inicio sin scroll trigger
const heroContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const heroItem = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: EASE },
};

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      {/* Fondos decorativos — estáticos, sin vibración */}
      <div className="hero__bg-glow hero__bg-glow--1" aria-hidden="true" />
      <div className="hero__bg-glow hero__bg-glow--2" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__line hero__line--left"  aria-hidden="true" />
      <div className="hero__line hero__line--right" aria-hidden="true" />

      <div className="section-container hero__content">
        <motion.div
          className="hero__inner"
          variants={heroContainer}
          initial="hidden"
          animate="visible"
        >
          {/* Logo eliminado */}

          {/* Badge */}
          <motion.div className="hero__badge" variants={heroItem}>
            Disponible para práctica profesional
          </motion.div>

          {/* Título */}
          <motion.h1 className="hero__title" variants={heroItem}>
            Hola, soy{" "}
            <span className="hero__title-accent">Deyner Zeballos</span>
          </motion.h1>

          {/* Subtítulo */}
          <motion.p className="hero__subtitle" variants={heroItem}>
            Estudiante de Ingeniería en Informática
            <br />
            <span className="hero__subtitle-tags">
              <span>Desarrollo Web</span>
              <span className="hero__dot">·</span>
              <span>Bases de Datos</span>
              <span className="hero__dot">·</span>
              <span>Power BI</span>
            </span>
          </motion.p>

          {/* Frase */}
          <motion.p className="hero__phrase" variants={heroItem}>
            Construyo soluciones digitales orientadas a resolver problemas reales en empresas.
          </motion.p>

          {/* Botones */}
          <motion.div className="hero__actions" variants={heroItem}>
            <a href="#proyectos"    className="btn btn-primary">Ver proyectos</a>
            <a href="#certificados" className="btn btn-outline">Ver certificados</a>
            <a href="#contacto"     className="btn btn-ghost">Contactarme</a>
          </motion.div>

          {/* Scroll indicator eliminado — causaba parpadeo */}
        </motion.div>
      </div>
    </section>
  );
}
