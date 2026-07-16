import { useScrollSpy } from "../hooks/useScrollSpy";
import "./SectionProgress.css";

const SECTIONS = [
  { id: "inicio",       label: "Inicio" },
  { id: "sobre-mi",     label: "Sobre mí" },
  { id: "habilidades",  label: "Habilidades" },
  { id: "proyectos",    label: "Proyectos" },
  { id: "certificados", label: "Certificados" },
  { id: "contacto",     label: "Contacto" },
];

export default function SectionProgress() {
  const active = useScrollSpy(SECTIONS.map((s) => s.id));

  const handleClick = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <nav className="section-progress" aria-label="Progreso de secciones">
      {SECTIONS.map((s) => (
        <button key={s.id}
          className={`section-progress__dot ${active === s.id ? "section-progress__dot--active" : ""}`}
          onClick={() => handleClick(s.id)}
          aria-label={`Ir a ${s.label}`}
          title={s.label}>
          <span className="section-progress__tooltip">{s.label}</span>
        </button>
      ))}
    </nav>
  );
}
