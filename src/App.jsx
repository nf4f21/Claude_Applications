import useTheme from './hooks/useTheme';
import useScrollAnimation from './hooks/useScrollAnimation';

import Navbar    from './components/Navbar';
import Hero      from './components/Hero';
import About     from './components/About';
import Projects  from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact   from './components/Contact';
import Footer    from './components/Footer';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  /* Attaches IntersectionObserver for all .fade-in-section elements */
  useScrollAnimation();

  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
