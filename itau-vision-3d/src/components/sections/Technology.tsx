import { motion } from 'framer-motion';
import TechOrb from '../three/TechOrb';
import './Technology.css';

const techs = [
  'React',
  'TypeScript',
  'Framer Motion',
  'CSS 3D',
  'UI/UX',
  'Responsive Design',
];

export default function Technology() {
  return (
    <section className="technology" id="tecnologia">
      <motion.div
        className="technology-content"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="technology-layout">
          
          {/* TEXTO */}
          <div>
            <span className="section-label">Tecnologia</span>

            <h2>
              Construído para parecer simples, mas com engenharia por trás.
            </h2>

            <div className="tech-list">
              {techs.map((tech, index) => (
                <motion.div
                  className="tech-item"
                  key={tech}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.08,
                  }}
                  viewport={{ once: true }}
                >
                  {tech}
                </motion.div>
              ))}
            </div>
          </div>

          {/* 3D */}
          <TechOrb />

        </div>
      </motion.div>
    </section>
  );
}