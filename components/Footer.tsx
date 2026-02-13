import Link from 'next/link'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer-section">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* About */}
          <div>
            <h3 className="footer-heading">About</h3>
            <p className="text-cream-100 text-sm leading-relaxed mb-4">
              Old Aberdeen: The Pilgrimage of Wisdom traces the Divine Presence through Old Aberdeen—from the coat of arms (Virgin Mary and Trinity) to King's College Chapel (modeled on Solomon's Temple) to the sacred treasures within. Every symbol, every date, every treasure points toward the Shekinah, the dwelling place of God among His people.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="footer-heading">Explore</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="footer-link">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/founding" className="footer-link">
                  The Founding
                </Link>
              </li>
              <li>
                <Link href="/kings-college-chapel" className="footer-link">
                  King's College Chapel
                </Link>
              </li>
              <li>
                <Link href="/treasures" className="footer-link">
                  Treasures
                </Link>
              </li>
              <li>
                <Link href="/wolf-in-sheeps-clothing" className="footer-link">
                  The Wolf
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="footer-heading">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://www.abdn.ac.uk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  University of Aberdeen
                </a>
              </li>
              <li>
                <a
                  href="https://www.abdn.ac.uk/about/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  University History
                </a>
              </li>
              <li>
                <a
                  href="https://www.abdn.ac.uk/visit/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  Visit Old Aberdeen
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-navy-700 pt-8">
          <p className="text-cream-100 text-sm text-center">
            Old Aberdeen: The Pilgrimage of Wisdom © {currentYear}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
