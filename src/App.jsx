import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Learning from './components/Learning';
import Coding from './components/Coding';
import Education from './components/Education';
import ResumeCTA from './components/ResumeCTA';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="portfolio-app">
      {/* Background visual components */}
      <div className="grid-overlay"></div>
      <div className="glow-ambient"></div>
      <div className="glow-ambient-secondary"></div>

      {/* Global Navigation Bar */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Learning />
        <Coding />
        <Education />
        <ResumeCTA />
        <Contact />
      </main>

      {/* Page Footer */}
      <Footer />

      <style>{`
        .portfolio-app {
          position: relative;
          min-height: 100vh;
          overflow-x: hidden;
          background-color: var(--bg-deep);
        }

        .main-content {
          position: relative;
          z-index: 2;
        }
      `}</style>
    </div>
  );
}
