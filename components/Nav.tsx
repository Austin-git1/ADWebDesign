'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/contact', label: 'Contact' },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-40"
      style={{
        backgroundColor: scrolled ? 'rgba(13,13,13,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(201,168,76,0.1)' : 'none',
        transition: 'background-color 0.4s ease, backdrop-filter 0.4s ease, border-color 0.4s ease',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8 flex items-center justify-between h-16 lg:h-20">
        <Link
          href="/"
          style={{
            fontFamily: 'var(--font-cormorant), Georgia, serif',
            fontSize: '1.4rem',
            fontWeight: 500,
            letterSpacing: '0.08em',
            color: '#C9A84C',
          }}
        >
          ADWebDesign
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                style={{
                  fontFamily: 'var(--font-inter), sans-serif',
                  fontSize: '0.8rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: pathname === href ? '#C9A84C' : '#FAF6F0',
                  borderBottom: pathname === href ? '1px solid #C9A84C' : '1px solid transparent',
                  paddingBottom: '2px',
                  transition: 'color 0.2s ease, border-color 0.2s ease',
                }}
                className="hover:text-[#C9A84C] hover:border-[#C9A84C]"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/contact"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2 text-xs tracking-widest uppercase border border-[#C9A84C] text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0D0D0D] transition-all duration-300"
          style={{ fontFamily: 'var(--font-inter), sans-serif' }}
        >
          Get a Quote
        </Link>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span
            className="block w-6 h-px bg-[#C9A84C] transition-all duration-300"
            style={{ transform: open ? 'rotate(45deg) translateY(6px)' : '' }}
          />
          <span
            className="block w-6 h-px bg-[#C9A84C] transition-all duration-300"
            style={{ opacity: open ? 0 : 1 }}
          />
          <span
            className="block w-6 h-px bg-[#C9A84C] transition-all duration-300"
            style={{ transform: open ? 'rotate(-45deg) translateY(-6px)' : '' }}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{
          maxHeight: open ? '300px' : '0',
          backgroundColor: 'rgba(13,13,13,0.97)',
          backdropFilter: 'blur(12px)',
        }}
      >
        <ul className="flex flex-col px-6 py-4 gap-4 border-t border-[#C9A84C]/10">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                style={{
                  fontFamily: 'var(--font-inter), sans-serif',
                  fontSize: '0.85rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: pathname === href ? '#C9A84C' : '#FAF6F0',
                }}
              >
                {label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/contact"
              className="inline-flex px-5 py-2 text-xs tracking-widest uppercase border border-[#C9A84C] text-[#C9A84C]"
              style={{ fontFamily: 'var(--font-inter), sans-serif' }}
            >
              Get a Quote
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
