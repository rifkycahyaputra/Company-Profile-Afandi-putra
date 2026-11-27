import { useRef, useState } from 'react'
import { useMotionValueEvent, useScroll } from 'motion/react'
import MobileBottomNav from '../components/MobileBottomNav'
import { Reveal } from '../components/RevealOnScroll'
import { MapPin, Menu, MessageCircle, X } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { company, consultationUrl } from '../config/company'
import { pages } from '../data/site'
import { usePageLocation } from '../hooks/usePageLocation'

function Wordmark() {
  return (
    <Link className="wordmark" to="/" aria-label="PT Afandi Putra, beranda">
      <img
        className="wordmark-logo"
        src={company.logo}
        alt={company.name}
        width={1920}
        height={1920}
      />
      <span>
        AFANDI PUTRA<small>KONSTRUKSI · DESAIN</small>
      </span>
    </Link>
  )
}

function Navigation() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (value) => setScrolled(value > 16))
  return (
    <header
      className="site-header"
      data-scrolled={scrolled}
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          setOpen(false)
          toggle.current?.focus()
        }
      }}
    >
      <div className="wrap header-inner">
        <Wordmark />
        <button
          className="menu-toggle"
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav
          id="main-nav"
          aria-label="Navigasi utama"
          className={open ? 'main-nav open' : 'main-nav'}
        >
          {pages.map(({ path, label }) => (
            <NavLink
              key={path}
              end={path === '/'}
              to={path}
              className={
                path === '/elegant-interior' ? 'brand-nav-link' : undefined
              }
              onClick={() => setOpen(false)}
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <Link className="button header-cta" to="/kontak">
          Konsultasi
        </Link>
      </div>
    </header>
  )
}

function FooterLinks() {
  return (
    <nav aria-label="Navigasi footer">
      {pages.slice(1).map(({ path, label }) => (
        <Link key={path} to={path}>
          {label}
        </Link>
      ))}
    </nav>
  )
}

export default function SiteLayout() {
  usePageLocation()
  const { pathname } = useLocation()
  const whatsapp = consultationUrl(
    'Halo PT Afandi Putra, saya ingin berkonsultasi tentang proyek saya.',
  )
  return (
    <>
      <a className="skip-link" href="#main">
        Lewati ke konten
      </a>
      <Navigation key={pathname} />
      <main id="main" tabIndex={-1}>
        <Reveal key={pathname} page>
          <Outlet />
        </Reveal>
      </main>
      <footer className="site-footer">
        <div className="wrap">
          <Reveal className="footer-grid">
            <div>
              <Wordmark />
              <p>Konstruksi, arsitektur, interior, dan custom furniture.</p>
            </div>
            <div className="footer-links-desktop">
              <h2>Jelajahi</h2>
              <FooterLinks />
            </div>
            <details className="footer-links-mobile">
              <summary>Jelajahi situs</summary>
              <FooterLinks />
            </details>
            <div>
              <h2>Lokasi</h2>
              <p className="location">
                <MapPin size={17} aria-hidden="true" /> {company.city}
              </p>
              {company.email && (
                <a href={`mailto:${company.email}`}>{company.email}</a>
              )}
            </div>
          </Reveal>
          <div className="footer-bottom">© {company.name}</div>
        </div>
      </footer>
      <MobileBottomNav />
      {company.whatsapp ? (
        <a
          className="floating-chat"
          href={whatsapp}
          aria-label="Konsultasi melalui WhatsApp"
        >
          <MessageCircle aria-hidden="true" />
        </a>
      ) : (
        <Link
          className="floating-chat floating-chat-fallback"
          to="/kontak"
          aria-label="Buka halaman konsultasi"
        >
          <MessageCircle aria-hidden="true" />
        </Link>
      )}
    </>
  )
}
