import Link from 'next/link';

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: '#0A0A0A',
        borderTop: '1px solid rgba(201,168,76,0.12)',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span
              style={{
                fontFamily: 'var(--font-cormorant), Georgia, serif',
                fontSize: '1.3rem',
                fontWeight: 500,
                color: '#C9A84C',
                letterSpacing: '0.08em',
              }}
            >
              ADWebDesign
            </span>
            <p
              style={{
                fontFamily: 'var(--font-inter), sans-serif',
                fontSize: '0.72rem',
                color: '#9A948E',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              Adrian, Michigan
            </p>
          </div>

          <nav className="flex items-center gap-6">
            {[
              { href: '/', label: 'Home' },
              { href: '/portfolio', label: 'Portfolio' },
              { href: '/pricing', label: 'Pricing' },
              { href: '/contact', label: 'Contact' },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                style={{
                  fontFamily: 'var(--font-inter), sans-serif',
                  fontSize: '0.72rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#9A948E',
                  transition: 'color 0.2s',
                }}
                className="hover:text-[#C9A84C]"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <div
          className="mt-8 pt-6 flex flex-col items-center gap-2"
          style={{ borderTop: '1px solid rgba(201,168,76,0.08)' }}
        >
          <p
            style={{
              fontFamily: 'var(--font-inter), sans-serif',
              fontSize: '0.72rem',
              color: '#5A5550',
              letterSpacing: '0.08em',
              textAlign: 'center',
            }}
          >
            © 2026 ADWebDesign · Adrian, Michigan · Built with passion
          </p>
          <p
            style={{
              fontFamily: 'var(--font-cormorant), Georgia, serif',
              fontSize: '0.7rem',
              fontStyle: 'italic',
              color: '#3A3530',
              letterSpacing: '0.06em',
            }}
          >
            Isaiah 66:22
          </p>
        </div>
      </div>
    </footer>
  );
}
