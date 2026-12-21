'use client';

const items = [
  'VINIL À PROVA DE ÁGUA',
  'ECO-FRIENDLY',
  'PORTUGAL & EUROPA',
  'DESIGN 100% CUSTOM',
  'TATUAGENS TEMPORÁRIAS',
  'EMBALAGENS SUSTENTÁVEIS',
];

export default function MarqueeStrip() {
  const repeated = [...items, ...items];

  return (
    <div
      style={{
        overflow: 'hidden',
        backgroundColor: '#0a0a0b',
        color: '#fafafa',
        borderRadius: '999px',
        border: '1px solid #27272a',
        padding: '14px 0',
        marginBottom: '40px',
        position: 'relative',
      }}
      aria-label="Destaques SURD"
    >
      <div className="surd-marquee-track">
        {repeated.map((label, idx) => (
          <span
            key={idx}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '20px',
              paddingRight: '20px',
              fontFamily: 'var(--font-space-grotesk), sans-serif',
              fontSize: '0.8rem',
              fontWeight: 700,
              letterSpacing: '0.12em',
              whiteSpace: 'nowrap',
            }}
          >
            <span>{label}</span>
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '999px',
                backgroundColor: '#22c55e',
                flexShrink: 0,
              }}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
