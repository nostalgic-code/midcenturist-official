'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap'
import { FOOTER_LINKS, SOCIAL_LINKS } from '@/lib/constants'

export default function Footer() {
  const pathname = usePathname()
  const big = useRef<HTMLDivElement>(null)

  // the footer outlives page changes, so measure again for each page's height
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from(big.current, {
        yPercent: 55,
        ease: 'none',
        scrollTrigger: { trigger: big.current, start: 'top bottom', end: 'bottom bottom', scrub: true },
      })
    },
    { dependencies: [pathname], revertOnUpdate: true },
  )

  return (
    <footer className="footer" aria-label="Site footer">
      <div className="wrap footer__inner">
        <div className="g4 footer__cols">
          <div className="footer__brand">
            <Image src="/logo/lockup-white.png" alt="midcenturist. Midcentury | Danish | Retro" width={332} height={220} />
            <a href="mailto:shop@midcenturist.co.za">
              <span className="ul">shop@midcenturist.co.za</span>
            </a>
            <div className="footer__socials">
              {SOCIAL_LINKS.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              ))}
            </div>
          </div>
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <strong className="footer__title">{title}</strong>
              {links.map((l) => (
                <Link key={l.label} href={l.href} className="footer__link">
                  {l.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div ref={big} className="footer__big" aria-hidden="true">
          midcenturist.
        </div>
        <div className="footer__base">
          <span>&copy; {new Date().getFullYear()} Midcenturist SA. All rights reserved.</span>
          <span>Powered by Astro Technologies</span>
        </div>
      </div>
    </footer>
  )
}
