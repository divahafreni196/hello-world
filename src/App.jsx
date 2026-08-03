import { useEffect, useState } from 'react'
import './App.css'

const WORD = 'Hello World'

function useTypingEffect(text, speed = 120) {
  const [index, setIndex] = useState(0)
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    if (index < text.length) {
      const timer = setTimeout(() => setIndex((i) => i + 1), speed)
      return () => clearTimeout(timer)
    }
  }, [index, text, speed])

  useEffect(() => {
    const cursor = setInterval(() => setShowCursor((c) => !c), 500)
    return () => clearInterval(cursor)
  }, [])

  return { typed: text.slice(0, index), done: index === text.length, showCursor }
}

function useCountUp(target, duration = 1500, delay = 600) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    let raf
    const timer = setTimeout(() => {
      const start = performance.now()
      const step = (now) => {
        const p = Math.min((now - start) / duration, 1)
        setDisplay(Math.round(target * p))
        if (p < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }, delay)
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(raf)
    }
  }, [target, duration, delay])

  return display
}

function Gauge({ value = 72, size = 240 }) {
  const display = useCountUp(value)
  const min = 0
  const max = 100
  const angleStart = -120
  const angleRange = 240
  const cx = size / 2
  const cy = size / 2
  const r = size / 2 - 24

  const needleAngle = angleStart + (display / (max - min)) * angleRange

  const polar = (deg, radius) => {
    const rad = (deg * Math.PI) / 180
    return [cx + radius * Math.cos(rad), cy + radius * Math.sin(rad)]
  }

  const arcPath = (from, to) => {
    const [x1, y1] = polar(from, r)
    const [x2, y2] = polar(to, r)
    const large = Math.abs(to - from) > 180 ? 1 : 0
    return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`
  }

  const ticks = []
  for (let i = 0; i <= 5; i++) {
    const deg = angleStart + (i / 5) * angleRange
    const [x1, y1] = polar(deg, r - 12)
    const [x2, y2] = polar(deg, r - 4)
    const [lx, ly] = polar(deg, r - 24)
    ticks.push({ x1, y1, x2, y2, lx, ly, label: i * 20 })
  }

  return (
    <div className="gauge">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <linearGradient id="gaugeGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#e94560" />
            <stop offset="100%" stopColor="#ff6b6b" />
          </linearGradient>
        </defs>
        <circle cx={cx} cy={cy} r={r} fill="rgba(0,0,0,0.25)" stroke="rgba(255,255,255,0.1)" />
        <path
          d={arcPath(angleStart, angleStart + angleRange)}
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="14"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={arcPath(angleStart, needleAngle)}
          stroke="url(#gaugeGradient)"
          strokeWidth="14"
          strokeLinecap="round"
          fill="none"
          className="gauge-arc"
        />
        {ticks.map((t) => (
          <g key={t.label}>
            <line x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
            <text x={t.lx} y={t.ly + 4} textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="11">
              {t.label}
            </text>
          </g>
        ))}
        <g className="needle" style={{ transform: `rotate(${needleAngle}deg)`, transformOrigin: `${cx}px ${cy}px` }}>
          <line x1={cx} y1={cy + 14} x2={cx} y2={cy - r + 22} stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
        </g>
        <circle cx={cx} cy={cy} r="7" fill="#e94560" stroke="#ffffff" strokeWidth="2" />
        <text x={cx} y={cy + 42} textAnchor="middle" className="gauge-value">
          {display}
          <tspan>%</tspan>
        </text>
      </svg>
      <p className="gauge-label">Gauge</p>
    </div>
  )
}

function App() {
  const { typed, done, showCursor } = useTypingEffect(WORD)
  const [showSubtitle, setShowSubtitle] = useState(false)

  useEffect(() => {
    if (done) {
      const t = setTimeout(() => setShowSubtitle(true), 600)
      return () => clearTimeout(t)
    }
  }, [done])

  return (
    <div className="container">
      <h1 className="title">
        <span className="typed">{typed}</span>
        {!done && <span className={`cursor ${showCursor ? 'visible' : ''}`}>|</span>}
      </h1>
      {showSubtitle && (
        <>
          <p className="subtitle">Animasi ketikan dengan React</p>
          <div className="info">
            <p>Selamat datang di website ini!</p>
            <p>Website ini dibuat menggunakan React dan Vite.</p>
            <p>
              Teknologi yang digunakan:{' '}
              <span className="badge">React</span> <span className="badge">Vite</span>{' '}
              <span className="badge">CSS Animations</span>
            </p>
          </div>
        </>
      )}
      <Gauge value={72} />
    </div>
  )
}

export default App
