import { motion } from 'framer-motion';
import './Security.css';

const items = [
  'Token dinâmico',
  'Proteção de dados',
  'Autenticação inteligente',
  'Monitoramento ativo',
];

const logs = [
  'Login seguro verificado',
  'Token atualizado',
  'Dispositivo reconhecido',
];

export default function Security() {
  return (
    <section className="security" id="seguranca">
      <motion.div
        className="security-layout"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="security-content">
          <span className="section-label">Segurança</span>

          <h2>Uma camada visual de confiança para experiências financeiras.</h2>

          <p>
            Segurança não é só tecnologia invisível. A interface também precisa
            transmitir proteção, clareza e controle ao usuário.
          </p>

          <div className="security-grid">
            {items.map((item, index) => (
              <motion.div
                className="security-card"
                key={item}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.12, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <span>0{index + 1}</span>
                <strong>{item}</strong>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          className="security-panel"
          initial={{ opacity: 0, scale: 0.9, x: 40 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          viewport={{ once: true }}
        >
          <div className="panel-glow" />

          <div className="shield-orbit">
            <div className="orbit-ring ring-a" />
            <div className="orbit-ring ring-b" />

            <div className="shield-core">
              <svg viewBox="0 0 64 64" aria-hidden="true">
                <path
                  d="M32 6L52 15V29C52 43 43.5 54 32 58C20.5 54 12 43 12 29V15L32 6Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
                <path
                  d="M24 32L30 38L42 25"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          <div className="panel-status">
            <span>Sistema protegido</span>
            <strong>99.9%</strong>
          </div>

          <div className="auth-box">
            <div>
              <span>Autenticação</span>
              <strong>Token dinâmico ativo</strong>
            </div>
            <div className="auth-bar">
              <div />
            </div>
          </div>

          <div className="security-logs">
            {logs.map((log, index) => (
              <div key={log} className="security-log">
                <span>0{index + 1}</span>
                <p>{log}</p>
                <strong>OK</strong>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}