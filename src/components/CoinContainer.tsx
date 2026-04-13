import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { URL_API } from '../constants/api'
import type { CoinData } from '../interfaces/Coin'

const CoinContainer: React.FC = () => {

  const [coin, setCoin] = useState<CoinData | null>(null)
  const [loading, setLoading] = useState(true)
  const { id } = useParams()

  useEffect(() => {
    if (!id) return

    const base = URL_API || 'https://api.coingecko.com/api/v3'
    const url = `${base}/coins/markets?vs_currency=usd&ids=${encodeURIComponent(id)}&order=market_cap_desc&per_page=1&sparkline=false`

    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then(data => {
        const payload = Array.isArray(data) ? data[0] : data
        setCoin(payload)
        setLoading(false)
      })
      .catch(error => {
        console.error('Error fetching coin data:', error)
        setLoading(false)
      })

  }, [id])

  if (loading) return <p style={{ padding: 16 }}>Cargando...</p>
  if (!coin) return <p style={{ padding: 16 }}>Moneda no encontrada.</p>

  const fmt = {
    currency: (v?: number) => v == null ? '—' : v.toLocaleString(undefined, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }),
    number: (v?: number) => v == null ? '—' : v.toLocaleString(),
    percent: (v?: number) => v == null ? '—' : `${v.toFixed(2)}%`,
    date: (s?: string) => s ? new Date(s).toLocaleString() : '—'
  }

  const priceUp = (coin.price_change_24h ?? 0) >= 0

  return (
    <main style={styles.page}>
      <section style={styles.card}>
        <header style={styles.header}>
          <img src={coin.image} alt={coin.name} style={styles.logo} />
          <div>
            <h2 style={styles.name}>{coin.name} <span style={styles.symbol}>{coin.symbol.toUpperCase()}</span></h2>
            <div style={styles.priceRow}>
              <span style={styles.price}>{fmt.currency(coin.current_price)}</span>
              <span style={{ ...styles.change, color: priceUp ? '#059669' : '#dc2626' }}>
                {coin.price_change_24h != null ? (coin.price_change_24h >= 0 ? '▲ ' : '▼ ') : ''}
                {fmt.currency(Math.abs(coin.price_change_24h ?? 0))} • {fmt.percent(coin.price_change_percentage_24h)}
              </span>
            </div>
          </div>
        </header>

        <div style={styles.grid}>
          <Metric label="Market Cap" value={fmt.currency(coin.market_cap)} />
          <Metric label="Rank" value={coin.market_cap_rank ?? '—'} />
          <Metric label="Fully Diluted" value={fmt.currency(coin.fully_diluted_valuation ?? undefined)} />
          <Metric label="24h Volume" value={fmt.currency(coin.total_volume)} />
          <Metric label="24h High" value={fmt.currency(coin.high_24h)} />
          <Metric label="24h Low" value={fmt.currency(coin.low_24h)} />
          <Metric label="Market Cap Δ (24h)" value={`${fmt.currency(coin.market_cap_change_24h ?? undefined)} • ${fmt.percent(coin.market_cap_change_percentage_24h ?? undefined)}`} />
          <Metric label="Circulating Supply" value={fmt.number(coin.circulating_supply)} />
          <Metric label="Total Supply" value={fmt.number(coin.total_supply ?? undefined)} />
          <Metric label="Max Supply" value={fmt.number(coin.max_supply ?? undefined)} />
          <Metric label="ATH" value={`${fmt.currency(coin.ath ?? undefined)} (${fmt.percent(coin.ath_change_percentage ?? undefined)})`} />
          <Metric label="ATH Date" value={fmt.date(coin.ath_date)} />
          <Metric label="ATL" value={`${fmt.currency(coin.atl ?? undefined)} (${fmt.percent(coin.atl_change_percentage ?? undefined)})`} />
          <Metric label="ATL Date" value={fmt.date(coin.atl_date)} />
          <Metric label="Last Updated" value={fmt.date(coin.last_updated)} />
        </div>

      </section>
    </main>
  )
}

const Metric: React.FC<{ label: string, value: React.ReactNode }> = ({ label, value }) => (
  <div style={styles.metric}>
    <div style={styles.metricLabel}>{label}</div>
    <div style={styles.metricValue}>{value}</div>
  </div>
)

const styles: { [k: string]: React.CSSProperties } = {
  page: { padding: 24 },
  card: {
    maxWidth: 980,
    margin: '0 auto',
    background: 'white',
    borderRadius: 12,
    padding: 20,
    boxShadow: '0 6px 24px rgba(15,23,42,0.06)'
  },
  header: { display: 'flex', gap: 16, alignItems: 'center', marginBottom: 12 },
  logo: { width: 72, height: 72, borderRadius: 12, objectFit: 'cover' },
  name: { margin: 0, fontSize: 20 },
  symbol: { color: '#6b7280', fontSize: 13, marginLeft: 8 },
  priceRow: { display: 'flex', gap: 12, alignItems: 'baseline', marginTop: 6 },
  price: { fontSize: 22, fontWeight: 700 },
  change: { fontSize: 13 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, marginTop: 14 },
  metric: { padding: 12, background: 'linear-gradient(180deg,#f8fafc,#fff)', borderRadius: 8, border: '1px solid rgba(15,23,42,0.04)' },
  metricLabel: { fontSize: 12, color: '#6b7280' },
  metricValue: { fontSize: 16, marginTop: 6, fontWeight: 600 }
}

export default CoinContainer
