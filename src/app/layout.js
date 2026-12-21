// app/layout.js
import Navbar from './components/Navbar';
import BuyNow from './components/BuyNow';
import Link from 'next/link';
import { Space_Grotesk, Inter } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata = {
  title: 'SURD',
  description: 'Stick yoUR Design',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,300,0,0"
        />
        <header>
          <Navbar />
        </header>
        <main role="main">{children}</main>
        <BuyNow />
        <footer className="footer" role="contentinfo">
          <div className="footer-container">
            <div className="footer-main">
              <div className="footer-col">
                <h3 className="footer-heading">SURD</h3>
                <p className="footer-tagline">Stick yoUR Design.</p>
                <div className="socials">
                  <a
                    href="https://www.instagram.com/surd.pt/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </a>
                  <a
                    href="https://www.tiktok.com/@surd.pt"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Tiktok"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                    </svg>
                  </a>
                </div>
              </div>

              <div className="footer-col">
                <h4 className="footer-subheading">Explorar</h4>
                <Link href="/">Início</Link>
                <Link href="/materials">Materiais</Link>
                <Link href="/precos">Preçário</Link>
                <Link href="/faq">FAQ</Link>
              </div>

              <div className="footer-col">
                <h4 className="footer-subheading">Comunidade</h4>
                <Link href="/contacto">Contacto</Link>
                <Link href="/embaixadores">Vem ser embaixador!</Link>
                <p className="footer-cta-text">buy our stickers :)</p>
              </div>
            </div>

            <hr className="footer-divider" />

            <div className="footer-bottom">
              <div className="payment-methods">
                <span className="payment-badge">
                  <img src="/Revolut-Logo.png" alt="Revolut" className="payment-icon revolut" />
                </span>
                <span className="payment-badge">
                  <img src="/PayPal-Logo.png" alt="PayPal" className="payment-icon paypal" />
                </span>
                <span className="payment-badge">
                  <img src="/mb.png" alt="Multibanco" className="payment-icon" />
                </span>
                <span className="payment-badge">
                  <img src="/mbway.png" alt="MBWay" className="payment-icon" />
                </span>
              </div>
              <div className="footer-credits">
                <span>© {new Date().getFullYear()} SURD. Todos os direitos reservados.</span>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
