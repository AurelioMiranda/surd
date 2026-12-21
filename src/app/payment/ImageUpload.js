'use client';

import { useState, useEffect } from 'react';
import styles from './Payment.module.css';

const surfaces = [
  { id: 'light', label: 'Claro', bg: 'radial-gradient(circle at 20% 20%, #ffffff, #e4e4e7)' },
  { id: 'laptop', label: 'Portátil', bg: 'linear-gradient(135deg, #18181b 0%, #27272a 55%, #09090b 100%)' },
  { id: 'bottle', label: 'Garrafa', bg: 'linear-gradient(135deg, #14532d 0%, #166534 55%, #052e16 100%)' },
  { id: 'glass', label: 'Vidro', bg: 'linear-gradient(135deg, #bae6fd 0%, #e0f2fe 50%, #93c5fd 100%)' },
];

const shapes = [
  { id: 'circular', label: 'Circular' },
  { id: 'square', label: 'Quadrangular' },
  { id: 'custom', label: 'Customizado' },
];

const ImageUpload = ({ onUpload, defaultShape = 'circular' }) => {
  const [previewUrl, setPreviewUrl] = useState(null);
  const [surface, setSurface] = useState('laptop');
  const [shape, setShape] = useState(
    defaultShape === 'square' || defaultShape === 'glass'
      ? 'square'
      : defaultShape === 'custom'
      ? 'custom'
      : 'circular'
  );
  const [dieCut, setDieCut] = useState(true);

  useEffect(() => {
    if (defaultShape === 'square' || defaultShape === 'glass') {
      setShape('square');
    } else if (defaultShape === 'custom') {
      setShape('custom');
    } else {
      setShape('circular');
    }
  }, [defaultShape]);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      onUpload(file);
    }
  };

  const activeSurface = surfaces.find((s) => s.id === surface) || surfaces[1];

  const stickerBorderRadius =
    shape === 'circular' ? '999px' : shape === 'square' ? '14px' : '22px';

  return (
    <div className={styles.uploadBox}>
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className={styles.uploadInput}
      />

      {previewUrl && (
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {/* Mockup Controls */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {surfaces.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSurface(s.id)}
                  style={{
                    padding: '5px 12px',
                    borderRadius: '999px',
                    border: surface === s.id ? '1px solid #0a0a0b' : '1px solid #d4d4d8',
                    backgroundColor: surface === s.id ? '#0a0a0b' : '#ffffff',
                    color: surface === s.id ? '#ffffff' : '#3f3f46',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
              {shapes.map((sh) => (
                <button
                  key={sh.id}
                  type="button"
                  onClick={() => setShape(sh.id)}
                  style={{
                    padding: '5px 11px',
                    borderRadius: '999px',
                    border: shape === sh.id ? '1px solid #16a34a' : '1px solid #d4d4d8',
                    backgroundColor: shape === sh.id ? '#dcfce7' : '#ffffff',
                    color: shape === sh.id ? '#15803d' : '#3f3f46',
                    fontSize: '0.76rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {sh.label}
                </button>
              ))}

              <label
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  fontSize: '0.76rem',
                  fontWeight: 600,
                  color: '#3f3f46',
                  marginLeft: '4px',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={dieCut}
                  onChange={(e) => setDieCut(e.target.checked)}
                  style={{ accentColor: '#16a34a' }}
                />
                Borda branca
              </label>
            </div>
          </div>

          {/* Surface Preview Stage */}
          <div
            style={{
              width: '100%',
              minHeight: '240px',
              borderRadius: '16px',
              background: activeSurface.bg,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '28px',
              position: 'relative',
              border: '1px solid rgba(10, 10, 11, 0.12)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                padding: dieCut ? '10px' : '0',
                backgroundColor: dieCut ? '#ffffff' : 'transparent',
                borderRadius: stickerBorderRadius,
                boxShadow:
                  surface === 'glass'
                    ? '0 10px 28px rgba(15, 23, 42, 0.22)'
                    : '0 16px 40px rgba(0, 0, 0, 0.35)',
                transition: 'all 0.25s ease',
                maxWidth: '200px',
                transform: shape === 'custom' ? 'rotate(-2deg)' : 'none',
              }}
            >
              <img
                src={previewUrl}
                alt="Preview"
                style={{
                  width: shape === 'circular' ? '160px' : '100%',
                  height: shape === 'circular' ? '160px' : 'auto',
                  maxHeight: '190px',
                  objectFit: 'cover',
                  borderRadius: shape === 'circular' ? '999px' : shape === 'square' ? '8px' : '14px',
                  display: 'block',
                  opacity: surface === 'glass' ? 0.9 : 1,
                }}
              />
            </div>

            <span
              style={{
                position: 'absolute',
                bottom: '10px',
                right: '12px',
                fontSize: '0.7rem',
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                padding: '3px 9px',
                borderRadius: '999px',
                backgroundColor: 'rgba(10, 10, 11, 0.65)',
                color: '#ffffff',
              }}
            >
              Mockup · {activeSurface.label}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
