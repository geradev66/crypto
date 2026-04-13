import React from 'react'
import { Link } from 'react-router-dom'

const NotFound: React.FC = () => {
  return (
    <main style={styles.page}>
      <section style={styles.card}>
        <div style={styles.visual} aria-hidden>
          <svg width="140" height="140" viewBox="0 0 100 100">
            <defs>
              <linearGradient id="g" x1="0" x2="1">
                <stop offset="0%" stopColor="#FFD700" />
                <stop offset="100%" stopColor="#FF8C00" />
              </linearGradient>
            </defs>
            <g transform="translate(50,50)">
              <circle r="30" fill="url(#g)" stroke="#e6b800" strokeWidth="3" />
              <text x="0" y="6" fontSize="18" fontWeight="700" textAnchor="middle" fill="#3b3b3b">BTC</text>
              <g>
                <animateTransform attributeName="transform" type="translate" values="0 -6; 0 0; 0 -6" dur="1.6s" repeatCount="indefinite" />
                <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="6s" repeatCount="indefinite" additive="sum" />
              </g>
            </g>
          </svg>
        </div>

        <h1 style={styles.title}>404 — Bloque perdido</h1>
        <p style={styles.text}>
          Parece que este bloque no fue minado. La página que buscas se escapó a otra cadena.
        </p>

        <div style={styles.actions}>
          <Link to="/" style={styles.button}>Volver al inicio</Link>
          <Link to="/coins" style={styles.ghost}>Ver criptomonedas</Link>
        </div>

        <p style={styles.small}>
          Consejo: intenta verificar la URL o reiniciar tu cartera (y tu navegador).
        </p>
      </section>
    </main>
  )
}

const styles: { [k: string]: React.CSSProperties } = {
  page: {
    minHeight: '70vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem'
  },
  card: {
    maxWidth: 680,
    width: '100%',
    textAlign: 'center' as const,
    background: 'linear-gradient(180deg, rgba(255,255,255,0.9), #f7f9fc)',
    borderRadius: 12,
    padding: '2.5rem',
    boxShadow: '0 8px 30px rgba(20,20,40,0.08)'
  },
  visual: {
    margin: '0 auto 1rem',
    width: 140,
    height: 140
  },
  title: {
    margin: '0.5rem 0',
    fontSize: '1.6rem'
  },
  text: {
    color: '#444',
    margin: '0.4rem 0 1rem'
  },
  actions: {
    display: 'flex',
    gap: '0.75rem',
    justifyContent: 'center',
    marginTop: '1rem'
  },
  button: {
    display: 'inline-block',
    padding: '0.6rem 1rem',
    background: '#2563eb',
    color: '#fff',
    borderRadius: 8,
    textDecoration: 'none'
  },
  ghost: {
    display: 'inline-block',
    padding: '0.6rem 1rem',
    color: '#2563eb',
    borderRadius: 8,
    textDecoration: 'none',
    border: '1px solid rgba(37,99,235,0.15)'
  },
  small: {
    marginTop: '1rem',
    color: '#6b7280',
    fontSize: '0.9rem'
  }
}

export default NotFound
