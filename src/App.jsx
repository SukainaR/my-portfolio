import { useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import About from './sections/About';
import Contact from './sections/Contact';
import './styles/globals.css';

export default function App() {
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="dark bg-dark-bg text-dark-text min-h-screen">
      <Navigation />

      <main>
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Contact />
      </main>

      
      <footer className="border-t border-accent-emerald/20 py-8 text-center text-dark-text/50">
        <p>© 2024 Your Name. All rights reserved.</p>
      </footer>
    </div>
  );
}