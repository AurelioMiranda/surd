'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import {
  stickerPrices,
  stickerQuantities,
  stickerName,
  shippingCosts,
  locationTime,
  imageTreatmentPrices,
} from '../lib/pricing';
import { Reveal } from '../components/Reveal';
import styles from './Precos.module.css';

const categories = Object.keys(stickerPrices);
const treatmentTiers = ['Até 5 un.', '6 – 10 un.', '11 – 20 un.', '21 – 30 un.', '31 – 40 un.', '41 – 50 un.'];

export default function Precos() {
  const [activeType, setActiveType] = useState('circular');
  const [showTotal, setShowTotal] = useState(false);

  const sizes = Object.keys(stickerPrices[activeType]);
  const allQuantities = Array.from(
    new Set(sizes.flatMap((size) => stickerQuantities[activeType][size] || []))
  ).sort((a, b) => a - b);

  return (
    <div className={styles.container}>
      <Reveal>
        <div className={styles.header}>
          <span className={styles.kicker}>SURD · Preços</span>
          <h1 className={styles.title}>Preçário</h1>
        </div>
      </Reveal>

      <div className={styles.controlsBar}>
        <div className={styles.tabs} role="tablist" aria-label="Categorias de produtos">
          {categories.map((type) => (
            <button
              key={type}
              type="button"
              role="tab"
              aria-selected={activeType === type}
              onClick={() => setActiveType(type)}
              className={`${styles.tab} ${activeType === type ? styles.tabActive : ''}`}
            >
              {stickerName[type]}
            </button>
          ))}
        </div>

        <div className={styles.modeToggle} role="group" aria-label="Modo de preço">
          <button
            type="button"
            onClick={() => setShowTotal(false)}
            className={`${styles.modeBtn} ${!showTotal ? styles.modeBtnActive : ''}`}
          >
            Por un.
          </button>
          <button
            type="button"
            onClick={() => setShowTotal(true)}
            className={`${styles.modeBtn} ${showTotal ? styles.modeBtnActive : ''}`}
          >
            Total
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.section
          key={activeType}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22 }}
          className={styles.tableCard}
        >
          <div className={styles.tableHeader}>
            <h2 className={styles.categoryTitle}>{stickerName[activeType]}</h2>
            <Link href={`/payment?type=${encodeURIComponent(activeType)}`} className={styles.orderCta}>
              Encomendar
              <ArrowForwardIcon sx={{ fontSize: 15 }} />
            </Link>
          </div>

          <div className={styles.tableWrapper}>
            <table className={styles.priceTable}>
              <thead>
                <tr>
                  <th>Tamanho (cm)</th>
                  {allQuantities.map((qty) => (
                    <th key={qty}>{qty}x</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sizes.map((size) => {
                  const qtys = stickerQuantities[activeType][size] || [];
                  const prices = stickerPrices[activeType][size] || [];
                  return (
                    <tr key={size}>
                      <td>{size}</td>
                      {allQuantities.map((qty) => {
                        const idx = qtys.indexOf(qty);
                        if (idx === -1) return <td key={qty}>—</td>;
                        const val = showTotal ? prices[idx] * qty : prices[idx];
                        return (
                          <td key={qty}>
                            <Link
                              href={`/payment?type=${encodeURIComponent(activeType)}&size=${encodeURIComponent(size)}&qty=${qty}`}
                              className={styles.priceCell}
                              title="Selecionar na encomenda"
                            >
                              {val.toFixed(2)}€
                            </Link>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.section>
      </AnimatePresence>

      {/* Shipping & Image Treatment */}
      <Reveal>
        <div className={styles.infoGrid}>
          <div className={styles.miniCard}>
            <h3>Portes de envio</h3>
            {Object.entries(shippingCosts).map(([loc, cost]) => (
              <div key={loc} className={styles.miniRow}>
                <div>
                  <strong>{loc}</strong>
                  <span className={styles.miniSub}>{locationTime[loc]}</span>
                </div>
                <span className={styles.miniPrice}>{cost.toFixed(2)}€</span>
              </div>
            ))}
          </div>

          <div className={styles.miniCard}>
            <h3>Tratamento de imagem</h3>
            {imageTreatmentPrices.map((price, idx) => (
              <div key={idx} className={styles.miniRow}>
                <span>{treatmentTiers[idx]}</span>
                <span className={styles.miniPrice}>+{price.toFixed(2)}€</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* DELIVERY NOTICE */}
      <Reveal>
        <div className={styles.deliveryInfo}>
          <p>
            Tenha em atenção que o prazo de entrega e de produção varia entre <strong>10 e 15 dias</strong>,{' '}
            consoante a encomenda. Garantimos que a qualidade dos nossos produtos compensa qualquer tempo de espera!
          </p>
        </div>
      </Reveal>
    </div>
  );
}
