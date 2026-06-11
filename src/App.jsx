import { useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Projects from './sections/Projects';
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
      </main>
    </div>
  );
}