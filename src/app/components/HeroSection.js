'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { streetEase } from './Reveal';
import styles from '../Home.module.css';

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroGrid}>
        {/* Left: Copy & CTAs */}
        <div className={styles.heroCopy}>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: streetEase }}
            className={styles.heroBadge}
          >
            <span className={styles.heroBadgeDot} />
            Stick yoUR Design
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: streetEase }}
            className={styles.heroTitle}
          >
            O que é a SURD?
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: streetEase }}
            className={styles.heroDescription}
          >
            A SURD é uma startup portuguesa que comercializa stickers e tatuagens completamente personalizados por si, de alta qualidade e de forma sustentável.
            Connosco vai poder personalizar TUDO! O seu produto terá o seu design ou caso não tenha um, nós criamo-lo por si, só tem de nos dizer o que deseja!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: streetEase }}
            className={styles.heroActions}
          >
            <Link href="/payment" className={styles.btnPrimary}>
              Compre já
              <ArrowForwardIcon sx={{ fontSize: 18 }} />
            </Link>
            <Link href="/precos" className={styles.btnSecondary}>
              Preçário
            </Link>
          </motion.div>
        </div>

        {/* Right: Layered Sticker Showcase */}
        <div className={styles.heroVisual}>
          <motion.div
            initial={{ opacity: 0, scale: 0.92, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: -3 }}
            transition={{ duration: 0.65, delay: 0.15, ease: streetEase }}
            whileHover={{ rotate: 0, scale: 1.03 }}
            className={`${styles.heroCard} ${styles.heroCardBack}`}
          >
            <img src="/weekly/28d10m/5.png" alt="SURD Sticker Showcase 1" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25, ease: streetEase }}
            whileHover={{ y: -6, scale: 1.02 }}
            className={`${styles.heroCard} ${styles.heroCardMain}`}
          >
            <img src="/weekly/28d10m/6.png" alt="SURD Sticker Showcase Main" />
            <div className={styles.heroCardTag}>@surd.pt</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 4 }}
            transition={{ duration: 0.65, delay: 0.35, ease: streetEase }}
            whileHover={{ rotate: 0, scale: 1.04 }}
            className={`${styles.heroCard} ${styles.heroCardFront}`}
          >
            <img src="/weekly/28d10m/2.png" alt="SURD Sticker Showcase 2" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
