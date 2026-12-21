import { Reveal } from '../components/Reveal';
import styles from './Contacto.module.css';

export default function Contacto() {
  return (
    <div className={styles.container}>
      <Reveal>
        <section className={styles.contactCard}>
          <span className={styles.kicker}>SURD · Contacto</span>
          <h1 className={styles.title}>Vamos Conversar?</h1>
          <p className={styles.subtitle}>
            Tens alguma dúvida ou queres um orçamento personalizado?
            Estamos à distância de uma mensagem!
          </p>

          <div className={styles.options}>
            {/* Instagram Option */}
            <div className={styles.optionItem}>
              <div className={styles.iconCircle}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </div>
              <h3>Instagram</h3>
              <p>A forma mais rápida de falar connosco e ver o nosso portfólio.</p>
              <a
                href="https://www.instagram.com/surd.pt"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.button}
              >
                Enviar Mensagem
              </a>
            </div>

            {/* Email Option */}
            <div className={styles.optionItem}>
              <div className={styles.iconCircle}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </div>
              <h3>Email</h3>
              <p>Para parcerias, grandes encomendas ou questões formais.</p>
              <a href="mailto:surd4customer@gmail.com" className={styles.buttonSecondary}>
                surd4customer@gmail.com
              </a>
            </div>
          </div>

          <div className={styles.footerInfo}>
            <p>Respondemos geralmente em menos de 24 horas.</p>
          </div>
        </section>
      </Reveal>
    </div>
  );
}