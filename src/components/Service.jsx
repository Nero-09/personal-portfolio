import { useEffect, useRef } from 'react'
import './service.css'

const SERVICES = [
  {
    name: 'Web Design',
    description: 'User friendly design built to earn your customer trust.',
  },
  {
    name: 'Web Development',
    description: 'Fast, responsive websites built to work smoothly across devices.',
  },
  {
    name: 'E-commerce',
    description: 'Online stores that make it easy for customers to browse and buy.',
  },
  {
    name: 'Website Maintenance',
    description: 'Ongoing updates and improvements to keep your site running well.',
  },
]

export default function Services() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const rows = sectionRef.current?.querySelectorAll('.service-row')
    if (!rows) return

    if (!('IntersectionObserver' in window)) {
      rows.forEach((row) => row.classList.add('show'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    rows.forEach((row) => observer.observe(row))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" className="services" ref={sectionRef}>
      <p className="services-label">What I do</p>

      <h2 className="services-title">
        Services,
        <span>built for you.</span>
      </h2>

      <div className="services-list">
        {SERVICES.map((service, index) => (
          <a key={service.name} href="#contact" className="service-row">
            <span className="service-num">{String(index + 1).padStart(2, '0')}</span>
            <h3 className="service-name">{service.name}</h3>
            <p className="service-text">{service.description}</p>
            <span className="service-arrow" aria-hidden="true">
              &#8599;
            </span>
          </a>
        ))}
      </div>

      {/* price note under the list */}
      <div className="price-section">
        <p className="price-label">Websites start from</p>

        <div className="price-values">
          <span className="price-npr">Npr 20,000</span>
          <span className="price-divider" aria-hidden="true"></span>
          <span className="price-usd">$150</span>
        </div>

        <p className="price-text">
          The final quote depends on the number of pages and features.
          <a href="#contact"> Get a quote &#8599;</a>
        </p>
      </div>

    </section>
  )
}
