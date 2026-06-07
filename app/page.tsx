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
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

const marqueeText =
  'WEB DESIGN · ADRIAN MICHIGAN · LOCAL BUSINESSES · AFFORDABLE · PROFESSIONAL · ADWebDesign · ';

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const taglineRef = useFadeUp();
  const headlineRef = useFadeUp();
  const subRef = useFadeUp();
  const buttonsRef = useFadeUp();

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    [taglineRef, headlineRef, subRef, buttonsRef].forEach((r, i) => {
      if (r.current) {
        r.current.style.transitionDelay = `${i * 0.15}s`;
      }
    });
  }, []);

  return (
    <>
      {/* HERO */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grain-overlay"
        style={{ backgroundColor: '#0D0D0D' }}
      >
        {/* Background decorative lines */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(201,168,76,0.06) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute left-0 top-0 bottom-0 w-px pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, transparent, rgba(201,168,76,0.2) 30%, rgba(201,168,76,0.2) 70%, transparent)',
            marginLeft: '8%',
          }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-px pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, transparent, rgba(201,168,76,0.2) 30%, rgba(201,168,76,0.2) 70%, transparent)',
            marginRight: '8%',
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl mx-auto">
          <div ref={taglineRef} className="fade-up mb-6">
            <span
              style={{
                fontFamily: 'var(--font-inter), sans-serif',
                fontSize: '0.72rem',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: '#C9A84C',
                borderTop: '1px solid rgba(201,168,76,0.4)',
                borderBottom: '1px solid rgba(201,168,76,0.4)',
                padding: '6px 16px',
                display: 'inline-block',
              }}
            >
              Adrian, Michigan Web Design
            </span>
          </div>

          <h1
            ref={headlineRef}
            className="fade-up"
            style={{
              fontFamily: 'var(--font-cormorant), Georgia, serif',
              fontSize: 'clamp(3rem, 8vw, 6.5rem)',
              fontWeight: 400,
              fontStyle: 'italic',
              lineHeight: 1.1,
              color: '#FAF6F0',
              letterSpacing: '-0.01em',
              marginBottom: '1.5rem',
            }}
          >
            Websites That Work
            <br />
            <span style={{ color: '#C9A84C' }}>For Your Business</span>
          </h1>

          <p
            ref={subRef}
            className="fade-up"
            style={{
              fontFamily: 'var(--font-inter), sans-serif',
              fontSize: 'clamp(0.95rem, 2vw, 1.15rem)',
              color: '#9A948E',
              letterSpacing: '0.02em',
              lineHeight: 1.7,
              maxWidth: '480px',
              marginBottom: '2.5rem',
            }}
          >
            Local web design for Adrian, Michigan and surrounding areas
          </p>

          <div ref={buttonsRef} className="fade-up flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/portfolio"
              className="px-8 py-3.5 text-sm tracking-widest uppercase transition-all duration-300 hover:scale-105"
              style={{
                fontFamily: 'var(--font-inter), sans-serif',
                backgroundColor: '#C9A84C',
                color: '#0D0D0D',
                fontWeight: 500,
                letterSpacing: '0.14em',
              }}
            >
              See My Work
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3.5 text-sm tracking-widest uppercase border border-[#C9A84C] text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0D0D0D] transition-all duration-300"
              style={{
                fontFamily: 'var(--font-inter), sans-serif',
                letterSpacing: '0.14em',
              }}
            >
              Get A Quote
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <div
            style={{
              width: '1px',
              height: '48px',
              background: 'linear-gradient(to bottom, #C9A84C, transparent)',
            }}
          />
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <div
        style={{
          backgroundColor: '#0D0D0D',
          borderTop: '1px solid rgba(201,168,76,0.15)',
          borderBottom: '1px solid rgba(201,168,76,0.15)',
          overflow: 'hidden',
          padding: '14px 0',
        }}
      >
        <div
          className="flex whitespace-nowrap"
          style={{ animation: 'marquee 40s linear infinite' }}
        >
          {[0, 1].map((i) => (
            <span
              key={i}
              style={{
                fontFamily: 'var(--font-inter), sans-serif',
                fontSize: '0.7rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#C9A84C',
                paddingRight: '0',
              }}
            >
              {marqueeText.repeat(8)}
            </span>
          ))}
        </div>
      </div>

      {/* VALUE SECTION */}
      <section className="py-28 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12">
          {[
            {
              num: '01',
              title: 'Local & Personal',
              body: "You work directly with me — no agencies, no middlemen. I'm invested in your success.",
            },
            {
              num: '02',
              title: 'Crafted with Purpose',
              body: 'Every site is hand-built for your specific goals, audience, and brand identity.',
            },
            {
              num: '03',
              title: 'Fast Turnaround',
              body: 'Starter sites delivered in 5–7 days. Professional packages in 7–14 days. No waiting.',
            },
          ].map((item) => (
            <ValueCard key={item.num} {...item} />
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section
        className="relative py-28 px-6 overflow-hidden"
        style={{
          background: 'linear-gradient(to bottom, #0D0D0D, #111008)',
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(201,168,76,0.07) 0%, transparent 70%)',
          }}
        />
        <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto gap-6">
          <h2
            style={{
              fontFamily: 'var(--font-cormorant), Georgia, serif',
              fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
              fontWeight: 400,
              fontStyle: 'italic',
              color: '#FAF6F0',
              lineHeight: 1.15,
            }}
          >
            Ready to make your <span style={{ color: '#C9A84C' }}>business stand out?</span>
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-inter), sans-serif',
              fontSize: '0.95rem',
              color: '#9A948E',
              lineHeight: 1.7,
            }}
          >
            Starting at just $300. Let's build something that grows your business.
          </p>
          <Link
            href="/pricing"
            className="px-10 py-4 text-sm tracking-widest uppercase transition-all duration-300 hover:scale-105"
            style={{
              fontFamily: 'var(--font-inter), sans-serif',
              backgroundColor: '#C9A84C',
              color: '#0D0D0D',
              fontWeight: 500,
              letterSpacing: '0.14em',
            }}
          >
            View Pricing
          </Link>
        </div>
      </section>
    </>
  );
}

function ValueCard({ num, title, body }: { num: string; title: string; body: string }) {
  const ref = useFadeUp();
  return (
    <div
      ref={ref}
      className="fade-up flex flex-col gap-4"
      style={{ borderTop: '1px solid rgba(201,168,76,0.2)', paddingTop: '2rem' }}
    >
      <span
        style={{
          fontFamily: 'var(--font-cormorant), Georgia, serif',
          fontSize: '0.85rem',
          color: 'rgba(201,168,76,0.5)',
          letterSpacing: '0.15em',
        }}
      >
        {num}
      </span>
      <h3
        style={{
          fontFamily: 'var(--font-cormorant), Georgia, serif',
          fontSize: '1.6rem',
          fontWeight: 500,
          color: '#FAF6F0',
          letterSpacing: '0.02em',
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontFamily: 'var(--font-inter), sans-serif',
          fontSize: '0.9rem',
          color: '#9A948E',
          lineHeight: 1.7,
        }}
      >
        {body}
      </p>
    </div>
  );
}
