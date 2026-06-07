'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';

function useFadeUp() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('visible'); obs.unobserve(el); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

const packages = [
  {
    id: 'starter',
    name: 'Starter',
    price: '$300',
    tagline: 'Perfect for getting online',
    featured: false,
    features: [
      'Up to 3 pages',
      'Mobile responsive design',
      'Contact info & map',
      'Basic animations',
      'Delivered in 5–7 days',
      '1 revision included',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    price: '$600',
    tagline: 'For businesses ready to grow',
    featured: true,
    features: [
      'Up to 6 pages',
      'Advanced animations',
      'Gallery section',
      'Google Maps integration',
      'SEO basics',
      'Social media links',
      'Delivered in 7–14 days',
      '3 revisions included',
    ],
  },
];

export default function PricingPage() {
  const headerRef = useFadeUp();
  const cardsRef = useFadeUp();
  const noteRef = useFadeUp();

  return (
    <div style={{ backgroundColor: '#0D0D0D', minHeight: '100vh', paddingTop: '7rem' }}>
      {/* Header */}
      <div className="max-w-6xl mx-auto px-6 lg:px-8 pb-16 text-center">
        <div ref={headerRef} className="fade-up">
          <span
            style={{
              fontFamily: 'var(--font-inter), sans-serif',
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#C9A84C',
            }}
          >
            Transparent Pricing
          </span>
          <h1
            style={{
              fontFamily: 'var(--font-cormorant), Georgia, serif',
              fontSize: 'clamp(2.8rem, 6vw, 5rem)',
              fontWeight: 400,
              fontStyle: 'italic',
              color: '#FAF6F0',
              lineHeight: 1.1,
              marginTop: '0.75rem',
              marginBottom: '1rem',
            }}
          >
            Simple, Honest Packages
          </h1>
          <p
            style={{
              fontFamily: 'var(--font-inter), sans-serif',
              fontSize: '0.95rem',
              color: '#9A948E',
              maxWidth: '420px',
              lineHeight: 1.7,
              margin: '0 auto',
            }}
          >
            No hidden fees. No surprises. Everything you need, nothing you don't.
          </p>
        </div>
      </div>

      {/* Cards */}
      <div
        ref={cardsRef}
        className="fade-up max-w-4xl mx-auto px-6 lg:px-8 pb-16"
      >
        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          {packages.map((pkg) => (
            <PricingCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </div>

      {/* Note */}
      <div
        ref={noteRef}
        className="fade-up max-w-4xl mx-auto px-6 lg:px-8 pb-28 text-center"
      >
        <div
          style={{
            border: '1px solid rgba(201,168,76,0.12)',
            padding: '2rem',
            backgroundColor: '#0A0A0A',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-inter), sans-serif',
              fontSize: '0.85rem',
              color: '#9A948E',
              lineHeight: 1.7,
            }}
          >
            Not sure which package fits your needs?{' '}
            <a
              href="https://www.facebook.com/profile.php?id=61576289947542"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#C9A84C', textDecoration: 'underline', textUnderlineOffset: '3px' }}
            >
              Message me on Facebook
            </a>{' '}
            — I'm happy to help you choose.
          </p>
        </div>

        {/* FAQ row */}
        <div className="mt-16 grid sm:grid-cols-3 gap-8 text-left">
          {[
            {
              q: 'What do I need to provide?',
              a: "Your logo (or we'll create a simple text one), photos, and the text for your pages. I'll handle the rest.",
            },
            {
              q: 'Do you offer hosting?',
              a: "I'll guide you through setting up hosting. Common choices are Vercel, Netlify, or your own domain registrar.",
            },
            {
              q: 'Can I add pages later?',
              a: 'Yes. Additional pages beyond your package can be added for a small fee agreed upon upfront.',
            },
          ].map((item) => (
            <div key={item.q}>
              <h4
                style={{
                  fontFamily: 'var(--font-cormorant), Georgia, serif',
                  fontSize: '1.15rem',
                  fontWeight: 500,
                  color: '#FAF6F0',
                  marginBottom: '0.5rem',
                }}
              >
                {item.q}
              </h4>
              <p
                style={{
                  fontFamily: 'var(--font-inter), sans-serif',
                  fontSize: '0.82rem',
                  color: '#9A948E',
                  lineHeight: 1.7,
                }}
              >
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PricingCard({ pkg }: { pkg: (typeof packages)[0] }) {
  return (
    <div
      style={{
        border: pkg.featured ? '1px solid rgba(201,168,76,0.5)' : '1px solid rgba(201,168,76,0.12)',
        backgroundColor: pkg.featured ? '#0E0C07' : '#0A0A0A',
        padding: '2.5rem',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: pkg.featured ? '0 0 40px rgba(201,168,76,0.06)' : 'none',
      }}
    >
      {pkg.featured && (
        <div
          style={{
            position: 'absolute',
            top: '-1px',
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: '#C9A84C',
            color: '#0D0D0D',
            fontFamily: 'var(--font-inter), sans-serif',
            fontSize: '0.6rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            fontWeight: 600,
            padding: '4px 16px',
          }}
        >
          Most Popular
        </div>
      )}

      <div style={{ marginBottom: '2rem' }}>
        <span
          style={{
            fontFamily: 'var(--font-inter), sans-serif',
            fontSize: '0.7rem',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: pkg.featured ? '#C9A84C' : '#9A948E',
          }}
        >
          {pkg.name}
        </span>
        <div className="flex items-baseline gap-2 mt-2">
          <span
            style={{
              fontFamily: 'var(--font-cormorant), Georgia, serif',
              fontSize: '3.5rem',
              fontWeight: 400,
              color: pkg.featured ? '#C9A84C' : '#FAF6F0',
              lineHeight: 1,
            }}
          >
            {pkg.price}
          </span>
        </div>
        <p
          style={{
            fontFamily: 'var(--font-inter), sans-serif',
            fontSize: '0.8rem',
            color: '#9A948E',
            marginTop: '0.4rem',
          }}
        >
          {pkg.tagline}
        </p>
      </div>

      <ul className="flex flex-col gap-3 flex-1 mb-8">
        {pkg.features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-3"
            style={{
              fontFamily: 'var(--font-inter), sans-serif',
              fontSize: '0.85rem',
              color: '#9A948E',
              lineHeight: 1.5,
            }}
          >
            <span style={{ color: '#C9A84C', marginTop: '1px', flexShrink: 0 }}>—</span>
            {feature}
          </li>
        ))}
      </ul>

      <Link
        href="/contact"
        className="block text-center py-3.5 text-sm tracking-widest uppercase transition-all duration-300 hover:scale-[1.02]"
        style={{
          fontFamily: 'var(--font-inter), sans-serif',
          letterSpacing: '0.14em',
          fontWeight: 500,
          backgroundColor: pkg.featured ? '#C9A84C' : 'transparent',
          color: pkg.featured ? '#0D0D0D' : '#C9A84C',
          border: pkg.featured ? 'none' : '1px solid rgba(201,168,76,0.4)',
        }}
      >
        Get Started
      </Link>
    </div>
  );
}
