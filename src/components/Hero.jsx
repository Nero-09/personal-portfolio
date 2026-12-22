import { useEffect, useRef, useState } from 'react'
import './hero.css'

const LIGHT_TONES = ['white', 'silver', 'steel']

// same input always gives the same output, so red tiles never jump around
function hash(c, r) {
  let h = (c * 73856093) ^ (r * 19349663)
  h = (h ^ (h >>> 13)) * 1274126177
  return ((h ^ (h >>> 16)) >>> 0) % 1000
}

export default function Hero() {
  const planeRef = useRef(null)
  const [grid, setGrid] = useState({ cols: 0, rows: 0, tile: 100 })

  useEffect(() => {
    const measure = () => {
      const el = planeRef.current
      if (!el) return
      const tile = window.innerWidth < 800 ? 70 : 100
      setGrid({
        cols: Math.ceil(el.clientWidth / tile),
        rows: Math.ceil(el.clientHeight / tile),
        tile,
      })
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const tiles = []
  for (let r = 0; r < grid.rows; r++) {
    for (let c = 0; c < grid.cols; c++) {
      const isLight = (r + c) % 2 === 0
      let cls

      if (isLight) {
        cls = LIGHT_TONES[((r + c) / 2) % 3]
      } else {
        // a few deep red tiles, only in the visible left part of the floor
        const inRedZone = c > grid.cols * 0.25 && c < grid.cols * 0.55
        cls = inRedZone && hash(c, r) < 110 ? 'red' : 'dark'
      }

      const style = isLight ? undefined : { animationDelay: `${(hash(c, r) % 40) / 10}s` }
      tiles.push(<div key={`${r}-${c}`} className={`hero-tile ${cls}`} style={style} />)
    }
  }

  return (
    <section className="hero">
      <div className="hero-floor">
        <div
          ref={planeRef}
          className="hero-plane"
          style={{
            gridTemplateColumns: `repeat(${grid.cols}, ${grid.tile}px)`,
            gridAutoRows: `${grid.tile}px`,
          }}
        >
          {tiles}
        </div>
      </div>

      <div className="hero-sheen" />

      <div className="hero-top">
        <p className="hero-meta">2026 &nbsp; NP / WORLDWIDE</p>
        <p className="hero-tag">Freelance web developer</p>
      </div>

      <div className="hero-main">
      <h1 className="hero-title">
        <span className="line">YOU</span>
        <span className="line">CLOSE.</span>
        <span className="line accent">IT STAYS OPEN.</span>
      </h1>

        <div className="hero-bottom">
          <p className="hero-text">
            At 11 at night, your shop is closed. Your website just told a customer what you sell and how to reach you. I'm Joel and I build websties.
          </p>
          <a href="#projects" className="hero-btn">View my work</a>
          <a href="#contact" className="hero-btn">Start a project</a>
        </div>
      </div>

      <div className="hero-sticker">Available for work</div>
    </section>
  )
}