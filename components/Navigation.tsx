'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const Navigation = () => {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  const links = [
    { href: '/', label: 'Home' },
    { href: '/founding', label: 'The Founding' },
    { href: '/kings-college-chapel', label: "King's College Chapel" },
    { href: '/treasures', label: 'Treasures' },
    { href: '/wolf-in-sheeps-clothing', label: 'The Wolf' },
  ]

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(href)
  }

  return (
    <nav className="sticky top-0 z-50 bg-cream-100 border-b border-stone-300 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 md:py-6 flex items-center justify-between">
        {/* Logo / Home Link */}
        <Link href="/" className="flex-shrink-0">
          <div className="font-serif text-xl md:text-2xl font-bold text-navy-800 hover:text-cream-600 transition-colors">
            Old Aberdeen
          </div>
          <div className="text-xs md:text-sm text-stone-600 font-body">Pilgrimage of Wisdom</div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {links.slice(1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link ${isActive(link.href) ? 'active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 hover:bg-cream-50 rounded-lg transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
        >
          <span className="w-6 h-0.5 bg-navy-800 transition-transform"></span>
          <span className="w-6 h-0.5 bg-navy-800 transition-transform"></span>
          <span className="w-6 h-0.5 bg-navy-800 transition-transform"></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-stone-200 px-6 py-4 space-y-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`block py-2 text-sm font-serif font-semibold ${
                isActive(link.href)
                  ? 'text-cream-600 border-l-2 border-cream-500 pl-4'
                  : 'text-stone-800 hover:text-cream-600'
              }`}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}

export default Navigation
