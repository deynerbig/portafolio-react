import { motion } from "framer-motion";
import { certificates } from "../data/certificatesData";
import FadeIn from "./motion/FadeIn";
import { fadeUp, fadeScale, staggerContainer } from "./motion/variants";
import "./Certificates.css";

export default function Certificates() {
  return (
    <section id="certificados" className="certificates">
      <div className="section-container">

        <FadeIn variants={fadeUp}>
          <span className="accent-tag">Certificados</span>
        </FadeIn>
        <FadeIn variants={fadeUp} delay={0.08}>
          <h2 className="section-title">Formación y logros</h2>
          <div className="section-divider" />
        </FadeIn>
        <FadeIn variants={fadeUp} delay={0.16}>
          <p className="section-subtitle">
            Certificaciones obtenidas en cursos y programas de formación profesional.
          </p>
        </FadeIn>

        {/* Padre controla el stagger — hijos solo tienen variants */}
        <motion.div
          className="certificates__grid"
          variants={staggerContainer(0.07)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.04 }}
        >
          {certificates.map((cert) => (
            <CertCard key={cert.id} cert={cert} />
          ))}
        </motion.div>

      </div>
    </section>
  );
}

function CertCard({ cert }) {
  return (
    <motion.div
      className="cert-card"
      variants={fadeScale}
      whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
    >
      <div className="cert-card__header">
        <div className="cert-card__icon" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593
              3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0
              01-3.296 1.043A3.745 3.745 0 0112 21c-1.268
              0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043
              3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013
              12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0
              011.043-3.296 3.746 3.746 0 013.296-1.043A3.746
              3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746
              3.746 0 013.296 1.043 3.746 3.746 0 011.043
              3.296A3.745 3.745 0 0121 12z" />
          </svg>
        </div>
        <div className="cert-card__meta">
          <span className="cert-card__year">{cert.year}</span>
          {cert.hours && <span className="cert-card__hours">{cert.hours}</span>}
        </div>
      </div>

      <div className="cert-card__info">
        <h3 className="cert-card__title">{cert.title}</h3>
        <p className="cert-card__institution">{cert.institution}</p>
        {cert.subjects?.length > 0 && (
          <ul className="cert-card__subjects">
            {cert.subjects.map((s) => <li key={s}>{s}</li>)}
          </ul>
        )}
        {cert.verificationCode && (
          <p className="cert-card__code">
            <span>Verificación:</span> {cert.verificationCode}
          </p>
        )}
      </div>

      <div className="cert-card__actions">
        {cert.file ? (
          <>
            <a href={cert.file} target="_blank" rel="noopener noreferrer"
              className="btn btn-primary cert-card__btn">
              Ver certificado
            </a>
            <a href={cert.file} download className="btn btn-ghost cert-card__btn">
              Descargar PDF
            </a>
          </>
        ) : (
          <span className="cert-card__soon">PDF próximamente</span>
        )}
      </div>
    </motion.div>
  );
}
