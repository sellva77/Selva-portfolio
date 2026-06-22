import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Certifications from './sections/Certifications';
import TechJourney from './sections/TechJourney';
import Achievements from './sections/Achievements';
import GitHubStats from './sections/GitHubStats';
import Contact from './sections/Contact';

export default function App() {
  return (
    <div style={{ background: '#0D1117', minHeight: '100vh', color: '#E6EDF3' }}>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <TechJourney />
        <Achievements />
        <GitHubStats />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
