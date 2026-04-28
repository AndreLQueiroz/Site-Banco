import { useEffect, useState } from 'react';
import './Header.css';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  function scrollToSection(id: string) {
    document.body.classList.add('scrolling');

    if (id === 'inicio') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });

      setTimeout(() => {
        document.body.classList.remove('scrolling');
      }, 700);

      return;
    }

    const element = document.getElementById(id);
    if (!element) {
      document.body.classList.remove('scrolling');
      return;
    }

    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });

    setTimeout(() => {
      document.body.classList.remove('scrolling');
    }, 700);
  }

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 50);
    }

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="logo-area" onClick={() => scrollToSection('inicio')}>
        <div className="logo-box">
          <svg className="brand-icon" viewBox="0 0 64 64" aria-hidden="true">
            <path
              d="M32 6L52 17.5V40.5L32 58L12 40.5V17.5L32 6Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <path
              d="M22 33H42"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M32 20V44"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx="32" cy="32" r="5" fill="currentColor" />
          </svg>
        </div>

        <div className="logo-text">
          <strong>Bank Vision</strong>
          <span>3D Banking Concept</span>
        </div>
      </div>

      <nav className="nav-links">
        <button onClick={() => scrollToSection('inicio')}>Início</button>
        <button onClick={() => scrollToSection('experiencia')}>
          Experiência
        </button>
        <button onClick={() => scrollToSection('cartoes')}>Cartões</button>
        <button onClick={() => scrollToSection('tecnologia')}>
          Tecnologia
        </button>
        <button onClick={() => scrollToSection('seguranca')}>
          Segurança
        </button>
      </nav>

      <button className="header-btn" onClick={() => scrollToSection('cartoes')}>
        Ver case
      </button>
    </header>
  );
}