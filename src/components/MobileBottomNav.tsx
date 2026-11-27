import {
  Building2,
  FolderOpen,
  House,
  Layers,
  MessageCircle,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'

const items = [
  { label: 'Beranda', path: '/', icon: House },
  { label: 'Profil', path: '/tentang-kami', icon: Building2 },
  { label: 'Layanan', path: '/layanan', icon: Layers },
  { label: 'Proyek', path: '/portofolio', icon: FolderOpen },
  { label: 'Kontak', path: '/kontak', icon: MessageCircle },
]

export default function MobileBottomNav() {
  return (
    <nav className="mobile-bottom-nav" aria-label="Navigasi cepat">
      {items.map(({ label, path, icon: Icon }) => (
        <NavLink key={path} to={path} end={path === '/'}>
          <Icon size={20} aria-hidden="true" />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
