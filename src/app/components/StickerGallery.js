'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CloseIcon from '@mui/icons-material/Close';

const galleryItems = [
  { src: '/weekly/28d10m/6.png', alt: 'Sticker SURD #1', tag: 'Vinil Custom' },
  { src: '/weekly/28d10m/5.png', alt: 'Sticker SURD #2', tag: 'Drop Semanal' },
  { src: '/weekly/28d10m/2.png', alt: 'Sticker SURD #3', tag: 'Circular' },
  { src: '/weekly/28d10m/3.png', alt: 'Sticker SURD #4', tag: 'Eco-Friendly' },
  { src: '/weekly/28d10m/4.png', alt: 'Sticker SURD #5', tag: 'SURD Studio' },
];

export default function StickerGallery() {
  const [active, setActive] = useState(null);

  return (
    <section
      style={{
        backgroundColor: '#ffffff',
        border: '1px solid #e4e4e7',
        borderRadius: '24px',
        padding: '40px',
        marginBottom: '32px',
        boxShadow: '0 4px 24px rgba(10, 10, 11, 0.04)',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '16px',
          flexWrap: 'wrap',
          marginBottom: '28px',
        }}
      >
        <div>
          <span
            style={{
              display: 'inline-block',
              fontFamily: 'var(--font-space-grotesk), sans-serif',
              fontSize: '0.75rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: '#16a34a',
              marginBottom: '8px',
            }}
          >
            Portfólio · @surd.pt
          </span>
          <h2
            style={{
              fontSize: '2rem',
              fontWeight: 700,
              color: '#0a0a0b',
              margin: 0,
            }}
          >
            Feito pela SURD
          </h2>
        </div>

        <a
          href="https://www.instagram.com/surd.pt/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 18px',
            borderRadius: '999px',
            backgroundColor: '#0a0a0b',
            color: '#ffffff',
            textDecoration: 'none',
            fontFamily: 'var(--font-space-grotesk), sans-serif',
            fontSize: '0.84rem',
            fontWeight: 600,
          }}
        >
          Ver mais no Instagram
        </a>
      </div>

      <div className="surd-gallery-bento">
        {galleryItems.map((item, idx) => (
          <motion.button
            key={item.src}
            type="button"
            onClick={() => setActive(item)}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className={`surd-gallery-tile ${idx === 0 ? 'surd-gallery-tile-featured' : ''}`}
            aria-label={`Ampliar ${item.alt}`}
          >
            <img src={item.src} alt={item.alt} />
            <span className="surd-gallery-tag">{item.tag}</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 2100,
              backgroundColor: 'rgba(10, 10, 11, 0.8)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
            }}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                position: 'relative',
                maxWidth: '560px',
                width: '100%',
                backgroundColor: '#18181b',
                border: '1px solid #3f3f46',
                borderRadius: '20px',
                padding: '14px',
              }}
            >
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Fechar"
                style={{
                  position: 'absolute',
                  top: '22px',
                  right: '22px',
                  width: '36px',
                  height: '36px',
                  borderRadius: '999px',
                  border: 'none',
                  backgroundColor: 'rgba(10, 10, 11, 0.85)',
                  color: '#ffffff',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <CloseIcon fontSize="small" />
              </button>
              <img
                src={active.src}
                alt={active.alt}
                style={{
                  width: '100%',
                  maxHeight: '72vh',
                  objectFit: 'contain',
                  borderRadius: '14px',
                  display: 'block',
                }}
              />
              <div
                style={{
                  padding: '12px 6px 4px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  color: '#e4e4e7',
                  fontSize: '0.9rem',
                  fontFamily: 'var(--font-space-grotesk), sans-serif',
                }}
              >
                <span>{active.alt}</span>
                <span style={{ color: '#4ade80', fontWeight: 700 }}>{active.tag}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
