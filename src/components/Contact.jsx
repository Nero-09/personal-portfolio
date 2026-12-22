import { useState } from 'react'
import './contact.css'

// replace these with your real details
const EMAIL = 'joelbuilds.web@gmail.com'
const SOCIALS = [
  { name: 'Instagram', link: 'https://www.instagram.com/joelbuilds.web' },
  // { name: 'GitHub', link: 'https://github.com/yourhandle' },
  { name: 'WhatsApp', link: 'https://wa.me/9779821859944' },
]

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // if copying is blocked, the mailto link still works
    }
  }

  return (
    <section id="contact" className="contact">
      <p className="contact-label">Contact</p>

      <h2 className="contact-title">
        Have a project?
        <span>Let's talk.</span>
      </h2>

      <div className="contact-mail">
        <a href={`mailto:${EMAIL}`} className="contact-email">
          {EMAIL} <b>&#8599;</b>
        </a>
        <button type="button" className="contact-copy" onClick={copyEmail}>
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>

      <ul className="contact-socials">
        {SOCIALS.map((s) => (
          <li key={s.name}>
            <a href={s.link} target="_blank" rel="noreferrer">
              {s.name} <b>&#8599;</b>
            </a>
          </li>
        ))}
      </ul>

      <footer className="contact-footer">
        <p>&copy; 2026 Joel. Based in Nepal, working worldwide.</p>
        <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
          Back to top &#8593;
        </a>
      </footer>
    </section>
  )
}