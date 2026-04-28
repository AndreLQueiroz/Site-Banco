import { useRef, useState } from 'react';

export default function Hero() {
  const [flipped, setFlipped] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = ((y / rect.height) - 0.5) * -22;
    const rotateY = ((x / rect.width) - 0.5) * 22;

    card.style.setProperty('--rotate-x', `${rotateX}deg`);
    card.style.setProperty('--rotate-y', `${rotateY}deg`);
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  }

  function handleMouseLeave() {
    const card = cardRef.current;
    if (!card) return;

    card.style.setProperty('--rotate-x', '0deg');
    card.style.setProperty('--rotate-y', '0deg');
  }

  return (
    <section className="hero" id="inicio">
      <div className="hero-content">
        <span className="badge">Projeto conceitual • React + TypeScript</span>

        <h1>
          O futuro da experiência bancária em <span>3D</span>
        </h1>

        <p>
          Uma landing page premium inspirada no setor financeiro, criada para
          demonstrar UI moderna, animações, profundidade visual e domínio de
          front-end para portfólio.
        </p>

        <div className="hero-actions">
          <button className="primary-btn">Explorar projeto</button>
          <a className="secondary-link" href="#cartoes">
            Ver cartões →
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="visual-orbit">
          <div className="glow-circle" />

          <div className="floating-pill pill-one">Pix inteligente</div>
          <div className="floating-pill pill-two">Clique no cartão</div>

          <div
            ref={cardRef}
            className={`card-3d ${flipped ? 'active' : ''}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={() => setFlipped(!flipped)}
          >
            <div className="card-inner">
              <div className="card-face card-front hero-premium-card">
                <div className="card-light" />

                <div className="premium-card-top">
                  <div className="premium-chip">
                    <span />
                    <span />
                    <span />
                  </div>

                  <div className="premium-badge">Vision Black</div>
                </div>

                <div className="premium-card-lines">
                  <span />
                  <span />
                  <span />
                </div>

                <div className="premium-card-bottom">
                  <div>
                    <p>Bank Vision</p>
                    <h3>Digital Card</h3>
                  </div>

                  <strong>•••• 2048</strong>
                </div>
              </div>

              <div className="card-face card-back">
                <div className="magnetic-line" />

                <div className="back-content">
                  <span>SEGURANÇA DIGITAL</span>
                  <strong>Token dinâmico</strong>
                  <p>
                    Autenticação inteligente para uma experiência mais segura.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}