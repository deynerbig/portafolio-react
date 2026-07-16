import FadeIn from "./motion/FadeIn";
import { fadeLeft, fadeRight, fadeUp, fadeScale } from "./motion/variants";
import "./About.css";

const highlights = [
  { icon: "💻", label: "Desarrollo Web",    desc: "React, JavaScript, HTML/CSS" },
  { icon: "🗄️", label: "Bases de Datos",   desc: "SQL, MongoDB, Firebase" },
  { icon: "📊", label: "Análisis de Datos", desc: "Power BI, Power Query, DAX" },
  { icon: "🔧", label: "Herramientas",      desc: "Git, GitHub, Vite, Node.js" },
];

export default function About() {
  return (
    <section id="sobre-mi" className="about section-alt">
      <div className="section-container">
        <div className="about__grid">

          {/* ── Columna texto ── */}
          <div className="about__text">
            <FadeIn variants={fadeUp}>
              <span className="accent-tag">Sobre mí</span>
            </FadeIn>

            <FadeIn variants={fadeUp} delay={0.08}>
              <h2>Desarrollador & Analista de Datos</h2>
              <div className="section-divider" style={{ margin: "12px 0 20px" }} />
            </FadeIn>

            <FadeIn variants={fadeUp} delay={0.16}>
              <p className="about__paragraph">
                Soy <strong>Deyner Zeballos Rojas</strong>, estudiante de Ingeniería en
                Informática con enfoque en el desarrollo de soluciones digitales que generan
                valor real para las empresas. Me apasiona construir aplicaciones web robustas,
                diseñar bases de datos eficientes y transformar datos en decisiones a través
                de dashboards.
              </p>
            </FadeIn>

            <FadeIn variants={fadeUp} delay={0.24}>
              <p className="about__paragraph">
                Tengo experiencia práctica en desarrollo frontend con <strong>React</strong>,
                gestión de bases de datos relacionales y no relacionales{" "}
                (<strong>SQL, MongoDB, Firebase</strong>), y visualización de datos con{" "}
                <strong>Power BI</strong>. Busco activamente una{" "}
                <strong>práctica profesional</strong> donde pueda aportar y seguir creciendo
                en un entorno real.
              </p>
            </FadeIn>

            <FadeIn variants={fadeUp} delay={0.32}>
              <div className="about__actions">
                <a href="#contacto"  className="btn btn-primary">Contactarme</a>
                <a href="#proyectos" className="btn btn-outline">Ver proyectos</a>
              </div>
            </FadeIn>
          </div>

          {/* ── Cards de áreas ── */}
          <div className="about__cards">
            {highlights.map((item, i) => (
              <FadeIn
                key={item.label}
                variants={fadeScale}
                delay={i * 0.1}
                className="about__card"
              >
                <span className="about__card-icon">{item.icon}</span>
                <div>
                  <h4 className="about__card-label">{item.label}</h4>
                  <p className="about__card-desc">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
