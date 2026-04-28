import { motion } from 'framer-motion';
import './Experience.css';

const cards = [
  {
    number: '01',
    title: 'Visual imersivo',
    text: 'Elementos com profundidade e movimento para criar impacto.',
  },
  {
    number: '02',
    title: 'Interação premium',
    text: 'Cartão com parallax, flip e glow dinâmico seguindo o cursor.',
  },
  {
    number: '03',
    title: 'Portfólio técnico',
    text: 'React, TypeScript, CSS avançado e animações com Framer Motion.',
  },
];

export default function Experience() {
  return (
    <section className="experience" id="experiencia">
      <motion.div
        className="experience-content"
        initial={{ opacity: 0, y: 90 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.span
          className="section-label"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Experiência digital
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
        >
          Uma interface pensada para parecer simples, mesmo usando tecnologia
          avançada.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          A proposta combina visual premium, profundidade 3D, microinterações e
          uma jornada clara para simular uma experiência bancária moderna.
        </motion.p>

        <div className="experience-grid">
          {cards.map((card, index) => (
            <motion.div
              className="experience-card"
              key={card.number}
              initial={{ opacity: 0, y: 70, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.75,
                delay: index * 0.18,
                ease: 'easeOut',
              }}
              viewport={{ once: true, amount: 0.35 }}
            >
              <strong>{card.number}</strong>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}