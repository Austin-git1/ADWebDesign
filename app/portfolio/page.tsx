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

const projects = [
  {
    id: 1,
    name: 'Luscious Dessertz LLC',
    description: 'Local dessert boutique — Adrian, MI',
    tags: ['HTML', 'CSS', 'JavaScript', 'Responsive'],
    href: 'https://austin-git1.github.io/luscious-dessertz',
    placeholder: false,
  },
  { id: 2, name: 'Coming Soon', description: '', tags: [], href: null, placeholder: true },
  { id: 3, name: 'Coming Soon', description: '', tags: [], href: null, placeholder: true },
  { id: 4, name: 'Coming Soon', description: '', tags: [], href: null, placeholder: true },
  { id: 5, name: 'Coming Soon', description: '', tags: [], href: null, placeholder: true },
];

export default function PortfolioPage() {
  const headerRef = useFadeUp();

  return (
    <div style={{ backgroundColor: '#0D0D0D', minHeight: '100vh', paddingTop: '7rem' }}>
      {/* Header */}
      <div className="max-w-6xl mx-auto px-6 lg:px-8 pb-16">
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
            My Work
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
            Portfolio
          </h1>
          <p
            style={{
              fontFamily: 'var(--font-inter), sans-serif',
              fontSize: '0.95rem',
              color: '#9A948E',
              maxWidth: '440px',
              lineHeight: 1.7,
            }}
          >
            Real sites built for real local businesses. Each one crafted with intention.
          </p>
          <div
            style={{
              width: '48px',
              height: '1px',
              backgroundColor: '#C9A84C',
              marginTop: '1.5rem',
            }}
          />
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto px-6 lg:px-8 pb-28">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} delay={i * 0.1} />
          ))}
        </div>
      </div>

      {/* CTA */}
      <div
        className="border-t"
        style={{ borderColor: 'rgba(201,168,76,0.12)', backgroundColor: '#0A0A0A' }}
      >
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-20 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2
              style={{
                fontFamily: 'var(--font-cormorant), Georgia, serif',
                fontSize: 'clamp(1.8rem, 4vw, 2.6rem)',
                fontStyle: 'italic',
                color: '#FAF6F0',
              }}
            >
              Want your business featured here?
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-inter), sans-serif',
                fontSize: '0.9rem',
                color: '#9A948E',
                marginTop: '0.5rem',
              }}
            >
              Let's build something together.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 px-8 py-3.5 text-sm tracking-widest uppercase transition-all duration-300 hover:scale-105"
            style={{
              fontFamily: 'var(--font-inter), sans-serif',
              backgroundColor: '#C9A84C',
              color: '#0D0D0D',
              fontWeight: 500,
              letterSpacing: '0.14em',
              whiteSpace: 'nowrap',
            }}
          >
            Start a Project
          </Link>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  delay,
}: {
  project: (typeof projects)[0];
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transitionDelay = `${delay}s`;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('visible'); obs.unobserve(el); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);

  if (project.placeholder) {
    return (
      <div
        ref={ref}
        className="fade-up group"
        style={{
          border: '1px solid rgba(201,168,76,0.1)',
          padding: '2rem',
          minHeight: '220px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.75rem',
          transition: 'border-color 0.3s ease',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(201,168,76,0.3)')}
        onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(201,168,76,0.1)')}
      >
        <div
          style={{
            width: '32px',
            height: '32px',
            border: '1px solid rgba(201,168,76,0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span style={{ color: 'rgba(201,168,76,0.5)', fontSize: '1.2rem' }}>+</span>
        </div>
        <span
          style={{
            fontFamily: 'var(--font-cormorant), Georgia, serif',
            fontSize: '1.2rem',
            fontStyle: 'italic',
            color: '#5A5550',
            letterSpacing: '0.04em',
          }}
        >
          Coming Soon
        </span>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className="fade-up group"
      style={{
        border: '1px solid rgba(201,168,76,0.15)',
        overflow: 'hidden',
        transition: 'border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(201,168,76,0.5)';
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 20px 40px rgba(201,168,76,0.08)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(201,168,76,0.15)';
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Preview area */}
      <div
        style={{
          height: '200px',
          backgroundColor: '#111008',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse at center, rgba(201,168,76,0.08) 0%, transparent 70%)',
          }}
        />
        <span
          style={{
            fontFamily: 'var(--font-cormorant), Georgia, serif',
            fontSize: '3.5rem',
            fontStyle: 'italic',
            color: 'rgba(201,168,76,0.15)',
            userSelect: 'none',
          }}
        >
          LD
        </span>
        {project.href && (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ backgroundColor: 'rgba(0,0,0,0.75)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <span
              style={{
                fontFamily: 'var(--font-inter), sans-serif',
                fontSize: '0.72rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#C9A84C',
                border: '1px solid rgba(201,168,76,0.5)',
                padding: '8px 20px',
              }}
            >
              View Live Site ↗
            </span>
          </a>
        )}
      </div>

      {/* Info */}
      <div style={{ padding: '1.5rem' }}>
        <h3
          style={{
            fontFamily: 'var(--font-cormorant), Georgia, serif',
            fontSize: '1.4rem',
            fontWeight: 500,
            color: '#FAF6F0',
            letterSpacing: '0.02em',
            marginBottom: '0.4rem',
          }}
        >
          {project.name}
        </h3>
        <p
          style={{
            fontFamily: 'var(--font-inter), sans-serif',
            fontSize: '0.82rem',
            color: '#9A948E',
            marginBottom: '1rem',
          }}
        >
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontFamily: 'var(--font-inter), sans-serif',
                fontSize: '0.65rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'rgba(201,168,76,0.7)',
                border: '1px solid rgba(201,168,76,0.2)',
                padding: '3px 10px',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
