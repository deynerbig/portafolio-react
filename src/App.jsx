import "./App.css";

import Navbar          from "./components/Navbar";
import Hero            from "./components/Hero";
import About           from "./components/About";
import Skills          from "./components/Skills";
import Projects        from "./components/Projects";
import Certificates    from "./components/Certificates";
import Contact         from "./components/Contact";
import SectionProgress from "./components/SectionProgress";

function App() {
  return (
    <>
      <Navbar />
      <SectionProgress />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certificates />
        <Contact />
      </main>
    </>
  );
}

export default App;
