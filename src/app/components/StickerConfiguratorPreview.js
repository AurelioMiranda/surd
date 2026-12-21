'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import {
  stickerPrices,
  stickerQuantities,
  stickerName,
  stickerProducts,
  imageTreatmentPrices,
} from '../lib/pricing';
import { streetEase } from './Reveal';
import styles from '../Home.module.css';

export default function StickerConfiguratorPreview() {
  const [selectedType, setSelectedType] = useState('circular');
  const sizeOptions = Object.keys(stickerPrices[selectedType]);
  const [selectedSize, setSelectedSize] = useState(sizeOptions[1] || sizeOptions[0]);
  const qtyOptions = stickerQuantities[selectedType][selectedSize] || stickerQuantities[selectedType][sizeOptions[0]];
  const [selectedQty, setSelectedQty] = useState(qtyOptions[1] || qtyOptions[0]);
  const [treatment, setTreatment] = useState(false);

  const handleTypeChange = (type) => {
    const nextSizes = Object.keys(stickerPrices[type]);
    const nextSize = nextSizes[0];
    const nextQtys = stickerQuantities[type][nextSize];
    setSelectedType(type);
    setSelectedSize(nextSize);
    setSelectedQty(nextQtys[0]);
    if (type === 'instaStickers') {
      setTreatment(false);
    }
  };

  const handleSizeChange = (size) => {
    const nextQtys = stickerQuantities[selectedType][size];
    setSelectedSize(size);
    setSelectedQty(nextQtys.includes(selectedQty) ? selectedQty : nextQtys[0]);
  };

  const activeQtyList = stickerQuantities[selectedType][selectedSize] || [];
  const priceIndex = activeQtyList.indexOf(selectedQty);
  const safeIndex = priceIndex >= 0 ? priceIndex : 0;
  const unitPrice = stickerPrices[selectedType][selectedSize]?.[safeIndex] ?? 0;
  const treatmentCost =
    treatment && selectedType !== 'instaStickers'
      ? imageTreatmentPrices[safeIndex] ?? 0
      : 0;
  const total = unitPrice * selectedQty + treatmentCost;

  const activeProduct = stickerProducts.find((p) => p.type === selectedType);

  return (
    <section className={styles.configurator}>
      <div className={styles.configGrid}>
        {/* Left: Controls */}
        <div className={styles.configControls}>
          <span className={styles.sectionKicker}>SURD · Pré-visualização</span>
          <h2 className={styles.configTitle}>Realizar encomenda</h2>

          {/* Product Type Pills */}
          <div className={styles.configGroup}>
            <span className={styles.configLabel}>Produtos</span>
            <div className={styles.typeGrid}>
              {stickerProducts.map((product) => {
                const isActive = selectedType === product.type;
                return (
                  <button
                    key={product.type}
                    type="button"
                    onClick={() => handleTypeChange(product.type)}
                    className={`${styles.typePill} ${isActive ? styles.typePillActive : ''}`}
                  >
                    {stickerName[product.type]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size & Quantity Row */}
          <div className={styles.configRow}>
            <label className={styles.configField}>
              <span className={styles.configLabel}>Tamanho (cm)</span>
              <select
                className={styles.configSelect}
                value={selectedSize}
                onChange={(e) => handleSizeChange(e.target.value)}
              >
                {sizeOptions.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>

            <div className={styles.configField}>
              <span className={styles.configLabel}>Quantidade</span>
              <div className={styles.qtyRow}>
                {activeQtyList.map((qty) => (
                  <button
                    key={qty}
                    type="button"
                    onClick={() => setSelectedQty(qty)}
                    className={`${styles.qtyPill} ${selectedQty === qty ? styles.qtyPillActive : ''}`}
                  >
                    {qty}x
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Treatment Toggle */}
          {selectedType !== 'instaStickers' && (
            <label className={styles.treatmentToggle}>
              <input
                type="checkbox"
                checked={treatment}
                onChange={(e) => setTreatment(e.target.checked)}
              />
              <span>
                Tratamento de imagem
                {treatmentCost > 0 && (
                  <span className={styles.treatmentPriceTag}>
                    +{treatmentCost.toFixed(2)}€
                  </span>
                )}
              </span>
            </label>
          )}
        </div>

        {/* Right: Live Summary Card */}
        <div className={styles.configSummary}>
          <div className={styles.summaryPreview}>
            <AnimatePresence mode="wait">
              <motion.img
                key={selectedType}
                src={activeProduct?.image}
                alt={activeProduct?.label}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.25, ease: streetEase }}
                className={styles.summaryImage}
              />
            </AnimatePresence>
            <div className={styles.summaryMeta}>
              <span className={styles.summaryBadge}>{selectedQty}x</span>
              <h3 className={styles.summaryName}>{stickerName[selectedType]}</h3>
              <p className={styles.summarySpec}>{selectedSize}</p>
            </div>
          </div>

          <div className={styles.summaryBreakdown}>
            <div className={styles.summaryLine}>
              <span>Preço / un.</span>
              <span>{unitPrice.toFixed(2)}€</span>
            </div>
            {treatment && selectedType !== 'instaStickers' && (
              <div className={styles.summaryLine}>
                <span>Tratamento de imagem</span>
                <span>+{treatmentCost.toFixed(2)}€</span>
              </div>
            )}
            <div className={styles.summaryDivider} />
            <div className={styles.summaryTotal}>
              <span>Preço total</span>
              <motion.strong
                key={total.toFixed(2)}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                {total.toFixed(2)}€
              </motion.strong>
            </div>
          </div>

          <Link
            href={`/payment?type=${encodeURIComponent(selectedType)}&size=${encodeURIComponent(selectedSize)}&qty=${selectedQty}&treatment=${treatment ? '1' : '0'}`}
            className={styles.summaryCta}
          >
            Compre já
            <ArrowForwardIcon sx={{ fontSize: 18 }} />
          </Link>
        </div>
      </div>
    </section>
  );
}
