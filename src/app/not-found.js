import Link from 'next/link';

export default function NotFound() {
  return (
    <div
      style={{
        maxWidth: '680px',
        margin: '88px auto 40px',
        padding: '0 24px',
      }}
    >
      <div
        style={{
          backgroundColor: '#0a0a0b',
          color: '#fafafa',
          border: '1px solid #27272a',
          borderRadius: '28px',
          padding: '64px 40px',
          textAlign: 'center',
          boxShadow: '0 24px 60px rgba(10, 10, 11, 0.16)',
        }}
      >
        <div
          style={{
            display: 'inline-block',
            padding: '6px 14px',
            borderRadius: '999px',
            backgroundColor: 'rgba(34, 197, 94, 0.14)',
            border: '1px solid rgba(34, 197, 94, 0.3)',
            color: '#4ade80',
            fontFamily: 'var(--font-space-grotesk), sans-serif',
            fontSize: '0.78rem',
            fontWeight: 700,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '20px',
          }}
        >
          Erro 404
        </div>
        <h1
          style={{
            fontSize: 'clamp(2.2rem, 5vw, 3.2rem)',
            fontWeight: 700,
            margin: '0 0 14px 0',
            color: '#ffffff',
          }}
        >
          Página não encontrada
        </h1>
        <p
          style={{
            fontSize: '1.02rem',
            lineHeight: 1.65,
            color: '#a1a1aa',
            maxWidth: '420px',
            margin: '0 auto 32px',
          }}
        >
          Parece que este sticker descolou-se. Volta ao início ou explora os nossos produtos.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <Link
            href="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '12px 24px',
              borderRadius: '999px',
              backgroundColor: '#16a34a',
              color: '#ffffff',
              textDecoration: 'none',
              fontFamily: 'var(--font-space-grotesk), sans-serif',
              fontWeight: 600,
              fontSize: '0.9rem',
            }}
          >
            Voltar ao início
          </Link>
          <Link
            href="/precos"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '12px 24px',
              borderRadius: '999px',
              border: '1px solid #3f3f46',
              color: '#fafafa',
              textDecoration: 'none',
              fontFamily: 'var(--font-space-grotesk), sans-serif',
              fontWeight: 600,
              fontSize: '0.9rem',
            }}
          >
            Ver Preçário
          </Link>
        </div>
      </div>
    </div>
  );
}
