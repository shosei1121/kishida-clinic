import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Phone, Menu, X } from 'lucide-react'
import './Header.css'

const navItems = [
  { path: '/', label: 'ホーム' },
  { path: '/clinic', label: '医院案内' },
  { path: '/medical', label: '診療案内' },
  { path: '/endoscopy', label: '内視鏡検査' },
  { path: '/fever', label: '発熱外来' },
  { path: '/vaccination', label: '予防接種' },
  { path: '/access', label: 'アクセス' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [location])

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="header__inner container">
        <Link to="/" className="header__logo">
          <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="岸田内科クリニック" />
        </Link>

        <nav className={`header__nav ${isOpen ? 'header__nav--open' : ''}`}>
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`header__link ${location.pathname === item.path ? 'header__link--active' : ''}`}
            >
              {item.label}
            </Link>
          ))}
          <a href="tel:0798-69-1320" className="btn btn-primary header__cta">
            <Phone size={16} />
            ご予約・お問合せ
          </a>
        </nav>

        <button
          className="header__toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="メニュー"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  )
}
