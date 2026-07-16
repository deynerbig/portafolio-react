import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { skillCategories } from "../data/skillsData";
import FadeIn from "./motion/FadeIn";
import { fadeUp, fadeScale, staggerContainer } from "./motion/variants";
import "./Skills.css";

export default function Skills() {
  return (
    <section id="habilidades" className="skills">
      <div className="section-container">

        <FadeIn variants={fadeUp}>
          <span className="accent-tag">Habilidades</span>
        </FadeIn>
        <FadeIn variants={fadeUp} delay={0.08}>
          <h2 className="section-title">Stack tecnológico</h2>
          <div className="section-divider" />
        </FadeIn>
        <FadeIn variants={fadeUp} delay={0.16}>
          <p className="section-subtitle">
            Tecnologías y herramientas con las que trabajo en proyectos de
            desarrollo, bases de datos y análisis de datos.
          </p>
        </FadeIn>

        <motion.div
          className="skills__grid"
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.05 }}
        >
          {skillCategories.map((cat) => (
            <SkillCard key={cat.category} cat={cat} />
          ))}
        </motion.div>

      </div>
    </section>
  );
}

/**
 * SkillCard — la barra se anima con Framer Motion (motion.div width)
 * cuando la card entra al viewport. Se repite cada vez (once: false).
 */
function SkillCard({ cat }) {
  const ref = useRef(null);
  // once:false → la barra se re-anima cada vez que la card entra al viewport
  const inView = useInView(ref, { once: false, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="skills__category"
      variants={fadeScale}
    >
      <h3 className="skills__category-title">{cat.category}</h3>
      <div className="skills__list">
        {cat.skills.map((skill) => (
          <SkillBar key={skill.name} skill={skill} inView={inView} />
        ))}
      </div>
    </motion.div>
  );
}

function SkillBar({ skill, inView }) {
  return (
    <div className="skills__item">
      <div className="skills__item-header">
        <span className="skills__item-name">{skill.name}</span>
        <span className="skills__item-level">{skill.level}%</span>
      </div>
      <div className="skills__bar">
        <motion.div
          className="skills__bar-fill"
          initial={{ width: 0 }}
          animate={{ width: inView ? `${skill.level}%` : 0 }}
          transition={{
            duration: 1.1,
            ease: [0.16, 1, 0.3, 1], // misma curva Apple del resto del sitio
            delay: 0.1,
          }}
        />
      </div>
    </div>
  );
}
