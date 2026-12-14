import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { LanguageProvider, useLanguage } from './i18n';

function PortfolioContent() {
  const { t } = useLanguage();
  return <>
    <a className="skip-link" href="#main-content">{t('Skip to content')}</a>
    <Navbar />
    <main id="main-content" tabIndex={-1}>
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Skills />
      <Education />
      <Contact />
    </main>
    <Footer />
  </>;
}

export default function App() {
  return <LanguageProvider><PortfolioContent /></LanguageProvider>;
}
