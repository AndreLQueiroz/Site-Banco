import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './CardsShowcase.css';

const cards = [
  {
    name: 'Vision Black',
    category: 'Cartão premium',
    desc: 'Feito para quem busca exclusividade, segurança avançada e benefícios digitais em uma experiência bancária moderna.',
    number: '•••• 9001',
    color: 'black',
    specs: ['Cashback inteligente', 'Atendimento prioritário', 'Seguro proteção digital'],
  },
  {
    name: 'Vision Infinite',
    category: 'Cartão elite',
    desc: 'Uma experiência completa com limite inteligente, controle financeiro e recursos avançados para alta performance.',
    number: '•••• 7007',
    color: 'orange',
    specs: ['Limite flexível', 'Controle por IA', 'Benefícios internacionais'],
  },
  {
    name: 'Vision Start',
    category: 'Cartão digital',
    desc: 'Pensado para o dia a dia, com praticidade, simplicidade e uma jornada 100% digital.',
    number: '•••• 2026',
    color: 'bronze',
    specs: ['Sem burocracia', 'Pix integrado', 'Gestão pelo app'],
  },
];

export default function CardsShowcase() {
  const [current, setCurrent] = useState(0);
  const card = cards[current];

  function nextCard() {
    setCurrent((prev) => (prev + 1) % cards.length);
  }

  function prevCard() {
    setCurrent((prev) => (prev - 1 + cards.length) % cards.length);
  }

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = ((y / rect.height) - 0.5) * -12;
    const rotateY = ((x / rect.width) - 0.5) * 18;

    e.currentTarget.style.setProperty('--x', `${x}px`);
    e.currentTarget.style.setProperty('--y', `${y}px`);
    e.currentTarget.style.setProperty('--rx', `${rotateX}deg`);
    e.currentTarget.style.setProperty('--ry', `${rotateY}deg`);
  }

  function handleMouseLeave(e: React.MouseEvent<HTMLDivElement>) {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '-18deg');
  }

  return (
    <section className="cards-showcase" id="cartoes">
      <div className="cards-product-layout">
        <div className="cards-text">
          <span className="section-label">Cartões digitais</span>

          <AnimatePresence mode="wait">
            <motion.div
              key={card.name}
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -35 }}
              transition={{ duration: 0.45 }}
            >
              <p className="card-category">{card.category}</p>
              <h2>{card.name}</h2>
              <p className="card-description">{card.desc}</p>

              <div className="specs-list">
                {card.specs.map((spec, index) => (
                  <motion.div
                    className="spec-item"
                    key={spec}
                    initial={{ opacity: 0, x: -25 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.08, duration: 0.35 }}
                  >
                    <span>✓</span>
                    <strong>{spec}</strong>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="cards-stage">
          <button className="arrow arrow-left" onClick={prevCard}>
            ‹
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={card.name}
              className={`product-card ${card.color}`}
              initial={{ opacity: 0, rotateY: -80, x: 120, scale: 0.86 }}
              animate={{ opacity: 1, rotateY: -18, x: 0, scale: 1 }}
              exit={{ opacity: 0, rotateY: 80, x: -120, scale: 0.86 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <div className="product-chip" />
              <div className="product-card-tag">{card.category}</div>

              <div className="card-lines">
                <span />
                <span />
                <span />
              </div>

              <div className="product-card-info">
                <h3>{card.name}</h3>
                <strong>{card.number}</strong>
              </div>
            </motion.div>
          </AnimatePresence>

          <button className="arrow arrow-right" onClick={nextCard}>
            ›
          </button>
        </div>
      </div>
    </section>
  );
}