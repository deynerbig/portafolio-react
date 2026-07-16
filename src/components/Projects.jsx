import { motion } from "framer-motion";
import { projects } from "../data/projectsData";
import FadeIn from "./motion/FadeIn";
import { fadeUp, fadeScale, staggerContainer } from "./motion/variants";
import "./Projects.css";

export default function Projects() {
  return (
    <section id="proyectos" className="projects section-alt">
      <div className="section-container">

        <FadeIn variants={fadeUp}>
          <span className="accent-tag">Proyectos</span>
        </FadeIn>
        <FadeIn variants={fadeUp} delay={0.08}>
          <h2 className="section-title">Lo que he construido</h2>
          <div className="section-divider" />
        </FadeIn>
        <FadeIn variants={fadeUp} delay={0.16}>
          <p className="section-subtitle">
            Proyectos académicos y personales que demuestran mis habilidades en
            desarrollo, bases de datos y análisis de datos.
          </p>
        </FadeIn>

        {/* Padre controla el stagger — hijos solo tienen variants */}
        <motion.div
          className="projects__grid"
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.05 }}
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>

      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <motion.article
      className="project-card"
      variants={fadeScale}
      whileHover={{ y: -5, transition: { duration: 0.2, ease: "easeOut" } }}
    >
      <div className="project-card__header">
        <span className="project-card__emoji" aria-hidden="true">{project.emoji}</span>
        <div className="project-card__dots" aria-hidden="true">
          <span /><span /><span />
        </div>
      </div>

      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.description}</p>
      </div>

      <div className="project-card__tags">
        {project.technologies.map((tech) => (
          <span key={tech} className="project-card__tag">{tech}</span>
        ))}
      </div>

      <div className="project-card__actions">
        {project.demoUrl ? (
          <a href={project.demoUrl} target="_blank" rel="noopener noreferrer"
            className="btn btn-primary project-card__btn">Ver demo</a>
        ) : (
          <button className="btn btn-primary project-card__btn" disabled>Ver detalle</button>
        )}
        {project.repoUrl ? (
          <a href={project.repoUrl} target="_blank" rel="noopener noreferrer"
            className="btn btn-ghost project-card__btn">
            <GithubIcon /> Repositorio
          </a>
        ) : (
          <button className="btn btn-ghost project-card__btn" disabled>
            <GithubIcon /> Repositorio
          </button>
        )}
      </div>
    </motion.article>
  );
}

function GithubIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}
