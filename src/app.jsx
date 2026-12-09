
import Hero from "./Hero.jsx";
import About from "./About.jsx";
import Education from "./Education.jsx";
import Experience from "./Experience.jsx";
import Skills from "./Skills.jsx";
import Projects from "./Projects.jsx";
import Certifications from "./Certifications.jsx";
import Achievements from "./Achievements.jsx";
import Contact from "./Contact.jsx";
import Footer from "./Footer.jsx";

import ScrollReveal from "./ScrollReveal.jsx";
import CursorWave from "./CursorWave.jsx";

function App() {
  return (
    <>
      {/* Cursor effect across the entire website */}
      <CursorWave />

      {/* Portfolio sections */}
      <Hero />
      <About />
      <Education />
      <Experience />
      <Skills />
      <Projects />
      <Certifications />
      <Achievements />
      <Contact />
      <Footer />

      {/* Scroll animations */}
      <ScrollReveal />
    </>
  );
}

export default App;
