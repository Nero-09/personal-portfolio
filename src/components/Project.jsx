import { useEffect, useRef, useState } from 'react'
import './project.css'

const PLACEHOLDER = 'https://restaurant-website-mu-six.vercel.app/'
const MUSIC_ACADEMY = 'https://dynamic-music-academy.vercel.app/'
const CREED = 'https://nero-09-creedofficialwebsite.vercel.app/'

// change title, tag, link and image for each project when you have the real ones
const PROJECTS = [
  { title: 'RESTAURANT WEBSITE', tag: '01 / RESTAURANT · LIVE', link: PLACEHOLDER, image: '' },
  { title: 'CREED MEDIA', tag: '02 / AGENCY · LIVE', link: CREED, image: '' },
  // { title: 'SALON CONCEPT', tag: '03 / CONCEPT · PREVIEW', link: PLACEHOLDER, image: '' },
  { title: 'MUSIC ACADEMY', tag: '04 / MUSIC ACADEMY · LIVE', link: MUSIC_ACADEMY, image: '' },
]

// shows a live, scaled-down copy of the site inside the card
function Preview({ url }) {
  const boxRef = useRef(null)
  const [scale, setScale] = useState(0.4)

  useEffect(() => {
    const el = boxRef.current
    const ro = new ResizeObserver(() => setScale(el.clientWidth / 1280))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div ref={boxRef} className="preview">
      <iframe
        src={url}
        title="project preview"
        loading="lazy"
        tabIndex={-1}
        style={{ transform: `scale(${scale})` }}
      />
    </div>
  )
}

export default function Projects() {
  const sectionRef = useRef(null)

  // fade the cards in as they scroll into view
  useEffect(() => {
    const cards = sectionRef.current.querySelectorAll('.project-card')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('show')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.1 }
    )
    cards.forEach((c) => io.observe(c))
    return () => io.disconnect()
  }, [])

  return (
    <section id="projects" className="projects" ref={sectionRef}>
      <p className="projects-label">Selected work</p>

      <h2 className="projects-title">
        Projects that,
        <span>Complete the task.</span>
      </h2>

      <div className="projects-grid">
        {PROJECTS.map((p) => (
          <a
            key={p.tag}
            href={p.link}
            target="_blank"
            rel="noreferrer"
            className="project-card"
          >
            <div className="project-media">
              {p.image ? <img src={p.image} alt={p.title} /> : <Preview url={p.link} />}

              <span className="project-tag">{p.tag}</span>
              <span className="project-arrow">&#8599;</span>
              <h3 className="project-name">
                <span>{p.title}</span>
              </h3>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}