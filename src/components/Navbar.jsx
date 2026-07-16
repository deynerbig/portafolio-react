import { useState, useEffect, useCallback } from "react";
import { useScrollSpy } from "../hooks/useScrollSpy";
import "./Navbar.css";

const SECTION_IDS = [
  "inicio", "sobre-mi", "habilidades",
  "proyectos", "certificados", "contacto",
];

const navLinks = [
  { label: "Inicio",        href: "#inicio" },
  { label: "Sobre mí",     href: "#sobre-mi" },
  { label: "Habilidades",   href: "#habilidades" },
  { label: "Proyectos",    href: "#proyectos" },
  { label: "Certificados",  href: "#certificados" },
  { label: "Contacto",     href: "#contacto" },
];

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const activeSection = useScrollSpy(SECTION_IDS);

  // Detectar scroll en window — scroll normal sin snap
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cerrar menú al redimensionar
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 768) setMenuOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Bloquear scroll del body cuando el menú está abierto
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  // Scroll suave con offset para el navbar fijo
  const handleLinkClick = useCallback((e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const id = href.replace("#", "");
    const target = document.getElementById(id);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top, behavior: "smooth" });
  }, []);

  return (
    <>
      <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
        <div className="navbar__inner">

          {/* Logo */}
          <a href="#inicio" className="navbar__logo"
            onClick={(e) => handleLinkClick(e, "#inicio")}>
            <img src="/certificados/LOGO.png"
              alt="Deyner Zeballos"
              className="navbar__logo-img" />
          </a>

          {/* Links desktop */}
          <nav className={`navbar__links ${menuOpen ? "navbar__links--open" : ""}`}
            aria-label="Navegación principal">
            {navLinks.map((link) => {
              const id       = link.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <a key={link.href} href={link.href}
                  className={`navbar__link ${isActive ? "navbar__link--active" : ""}`}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  aria-current={isActive ? "page" : undefined}>
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Hamburguesa */}
          <button
            className={`navbar__hamburger ${menuOpen ? "navbar__hamburger--open" : ""}`}
            onClick={() => setMenuOpen((p) => !p)}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}>
            <span /><span /><span />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="navbar__overlay"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true" />
      )}
    </>
  );
}
