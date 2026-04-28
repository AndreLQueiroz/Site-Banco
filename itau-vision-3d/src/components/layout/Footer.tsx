import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        {/* BRAND */}
        <div className="footer-brand">
          <div className="footer-logo">BV</div>

          <h3>Bank Vision</h3>

          <p>
            Conceito de experiência bancária digital com foco em interface,
            tecnologia e interação.
          </p>
        </div>

        {/* LINKS */}
        <div className="footer-links">
          <div>
            <span>Produto</span>
            <a href="#">Cartões</a>
            <a href="#">Experiência</a>
            <a href="#">Tecnologia</a>
          </div>

          <div>
            <span>Projeto</span>
            <a href="#">Sobre</a>
            <a href="#">Case</a>
            <a href="#">Contato</a>
          </div>

          <div>
            <span>Legal</span>
            <a href="#">Privacidade</a>
            <a href="#">Termos</a>
          </div>
        </div>

      </div>

      
      <div className="footer-cta">
        <h2>Pronto para explorar essa experiência?</h2>
        <button>Ver novamente</button>
      </div>

      
      <div
  className="footer-bottom"
  style={{
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '12px'
  }}
>
  <span>© 2026 Bank Vision — Concept Project</span>

  <div
    className="signature"
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: '14px'
    }}
  >
    <span style={{ fontSize: '14px' }}>
      Desenvolvido por
    </span>

    <img
      src="/assinatura.png"
      alt="Assinatura Andre Queiroz"
      style={{
        height: '160px',          
        width: 'auto',
        objectFit: 'contain',
        display: 'block',
        
      }}
    />
  </div>
</div>

    </footer>
  );
}