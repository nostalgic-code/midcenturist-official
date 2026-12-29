'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NAV_LINKS, SOCIAL_LINKS } from '@/lib/constants'
import { useCart } from '@/context/CartContext'
import { RollText } from '@/components/ui/RollText'

/** Fixed header (logo left, menu toggle centre, shop/search/cart right) and the full-screen menu it opens. */
export default function Navbar() {
  const pathname = usePathname()
  const { itemCount, openCart } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const close = () => setMenuOpen(false)
  const tab = menuOpen ? 0 : -1

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  // hold the page still behind the menu, and let Escape close it
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  return (
    <>
      <header className="header">
        <div className="wrap header__row">
          <Link href="/" aria-label="Midcenturist SA home" className="header__logo" onClick={close}>
            <Image src="/logo/logo-removebg-preview.png" alt="" width={300} height={300} priority />
          </Link>
          <button className="hb header__menu" aria-expanded={menuOpen} aria-controls="site-menu" onClick={() => setMenuOpen(!menuOpen)}>
            <span className={`hbl ${menuOpen ? 'on' : ''}`} aria-hidden="true">
              <i />
              <i />
            </span>
            <RollText>{menuOpen ? 'Close' : 'Menu'}</RollText>
          </button>
          <div className="header__right">
            <Link href="/shop" className="header__link" onClick={close}>
              <RollText>Shop</RollText>
            </Link>
            <Link href="/search" className="header__link" onClick={close}>
              <RollText>Search</RollText>
            </Link>
            <button
              className="hb"
              aria-label={`Cart, ${itemCount} items`}
              onClick={() => {
                close()
                openCart()
              }}
            >
              <svg className="header__cart" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M1.5 2.5h2.4l2.2 10.8h9.6l2-8H4.5" />
                <circle cx="7.4" cy="16.8" r="1.1" />
                <circle cx="14.6" cy="16.8" r="1.1" />
              </svg>
              <RollText>Cart ({itemCount})</RollText>
            </button>
          </div>
        </div>
      </header>

      <div id="site-menu" className={`menu ${menuOpen ? 'on' : ''}`} aria-hidden={!menuOpen}>
        <div className="wrap menu__inner">
          <nav aria-label="Main menu" className="menu__nav">
            {NAV_LINKS.map((item, i) => (
              <Link key={item.href} href={item.href} className="ln" onClick={close} tabIndex={tab}>
                <span style={{ fontWeight: i % 2 ? 300 : 500 }}>{item.label}</span>
              </Link>
            ))}
          </nav>
          <div className="menu__foot">
            <a href="mailto:shop@midcenturist.co.za" tabIndex={tab}>
              <span className="ul">shop@midcenturist.co.za</span>
            </a>
            <span className="menu__socials">
              {SOCIAL_LINKS.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" tabIndex={tab}>
                  {s.label}
                </a>
              ))}
            </span>
          </div>
        </div>
      </div>
    </>
  )
}
