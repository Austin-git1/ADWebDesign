'use client';

import { useEffect, useRef, useState } from 'react';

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

const inputStyle: React.CSSProperties = {
  width: '100%',
  backgroundColor: '#0A0A0A',
  border: '1px solid rgba(201,168,76,0.15)',
  color: '#FAF6F0',
  padding: '12px 16px',
  fontFamily: 'var(--font-inter), sans-serif',
  fontSize: '0.9rem',
  outline: 'none',
  transition: 'border-color 0.2s ease',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontFamily: 'var(--font-inter), sans-serif',
  fontSize: '0.68rem',
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  color: '#9A948E',
  marginBottom: '8px',
};

export default function ContactPage() {
  const headerRef = useFadeUp();
  const formRef = useFadeUp();
  const sideRef = useFadeUp();

  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  const focusStyle = (field: string): React.CSSProperties => ({
    ...inputStyle,
    borderColor: focused === field ? 'rgba(201,168,76,0.6)' : 'rgba(201,168,76,0.15)',
  });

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
            Get in Touch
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
              marginBottom: '0.75rem',
            }}
          >
            Let's Build Something
            <br />
            <span style={{ color: '#C9A84C' }}>Together</span>
          </h1>
          <p
            style={{
              fontFamily: 'var(--font-inter), sans-serif',
              fontSize: '0.92rem',
              color: '#9A948E',
              lineHeight: 1.7,
            }}
          >
            Based in Adrian, Michigan — serving Lenawee County
          </p>
          <div
            style={{ width: '48px', height: '1px', backgroundColor: '#C9A84C', marginTop: '1.5rem' }}
          />
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-6xl mx-auto px-6 lg:px-8 pb-28">
        <div className="grid lg:grid-cols-[1fr_380px] gap-12 lg:gap-16">
          {/* Form */}
          <div ref={formRef} className="fade-up">
            {sent ? (
              <div
                style={{
                  border: '1px solid rgba(201,168,76,0.3)',
                  padding: '3rem',
                  textAlign: 'center',
                  backgroundColor: '#0A0A0A',
                }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    border: '1px solid #C9A84C',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.5rem',
                    fontSize: '1.4rem',
                    color: '#C9A84C',
                  }}
                >
                  ✓
                </div>
                <h2
                  style={{
                    fontFamily: 'var(--font-cormorant), Georgia, serif',
                    fontSize: '2rem',
                    fontStyle: 'italic',
                    color: '#FAF6F0',
                    marginBottom: '0.75rem',
                  }}
                >
                  Message Received
                </h2>
                <p
                  style={{
                    fontFamily: 'var(--font-inter), sans-serif',
                    fontSize: '0.88rem',
                    color: '#9A948E',
                    lineHeight: 1.7,
                  }}
                >
                  Thank you for reaching out. I'll be in touch within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label style={labelStyle}>
                      Name <span style={{ color: '#C9A84C' }}>*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      style={focusStyle('name')}
                      onFocus={() => setFocused('name')}
                      onBlur={() => setFocused(null)}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Business Name</label>
                    <input
                      type="text"
                      placeholder="Your business"
                      style={focusStyle('business')}
                      onFocus={() => setFocused('business')}
                      onBlur={() => setFocused(null)}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label style={labelStyle}>
                      Email <span style={{ color: '#C9A84C' }}>*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      style={focusStyle('email')}
                      onFocus={() => setFocused('email')}
                      onBlur={() => setFocused(null)}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Phone (optional)</label>
                    <input
                      type="tel"
                      placeholder="(555) 000-0000"
                      style={focusStyle('phone')}
                      onFocus={() => setFocused('phone')}
                      onBlur={() => setFocused(null)}
                    />
                  </div>
                </div>

                <div>
                  <label style={labelStyle}>Package</label>
                  <select
                    style={{
                      ...focusStyle('package'),
                      appearance: 'none',
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23C9A84C' stroke-width='1.5' fill='none'/%3E%3C/svg%3E")`,
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'right 16px center',
                    }}
                    onFocus={() => setFocused('package')}
                    onBlur={() => setFocused(null)}
                  >
                    <option value="" style={{ backgroundColor: '#0A0A0A' }}>
                      Select a package...
                    </option>
                    <option value="starter" style={{ backgroundColor: '#0A0A0A' }}>
                      Starter — $300
                    </option>
                    <option value="professional" style={{ backgroundColor: '#0A0A0A' }}>
                      Professional — $600
                    </option>
                    <option value="unsure" style={{ backgroundColor: '#0A0A0A' }}>
                      Not sure yet
                    </option>
                  </select>
                </div>

                <div>
                  <label style={labelStyle}>
                    Message <span style={{ color: '#C9A84C' }}>*</span>
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell me about your business and what you're looking for..."
                    style={{
                      ...focusStyle('message'),
                      resize: 'vertical',
                      minHeight: '120px',
                    }}
                    onFocus={() => setFocused('message')}
                    onBlur={() => setFocused(null)}
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 py-4 text-sm tracking-widest uppercase transition-all duration-300 hover:scale-[1.02]"
                  style={{
                    fontFamily: 'var(--font-inter), sans-serif',
                    letterSpacing: '0.16em',
                    fontWeight: 500,
                    backgroundColor: '#C9A84C',
                    color: '#0D0D0D',
                    border: 'none',
                  }}
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Sidebar info */}
          <div ref={sideRef} className="fade-up flex flex-col gap-8">
            {/* Response time */}
            <div
              style={{
                border: '1px solid rgba(201,168,76,0.12)',
                padding: '1.75rem',
                backgroundColor: '#0A0A0A',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-inter), sans-serif',
                  fontSize: '0.65rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: '#C9A84C',
                }}
              >
                Response Time
              </span>
              <p
                style={{
                  fontFamily: 'var(--font-cormorant), Georgia, serif',
                  fontSize: '1.3rem',
                  fontStyle: 'italic',
                  color: '#FAF6F0',
                  marginTop: '0.5rem',
                  lineHeight: 1.4,
                }}
              >
                I typically respond within 24 hours
              </p>
            </div>

            {/* Facebook */}
            <div
              style={{
                border: '1px solid rgba(201,168,76,0.12)',
                padding: '1.75rem',
                backgroundColor: '#0A0A0A',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-inter), sans-serif',
                  fontSize: '0.65rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: '#C9A84C',
                }}
              >
                Find Me Online
              </span>
              <p
                style={{
                  fontFamily: 'var(--font-inter), sans-serif',
                  fontSize: '0.82rem',
                  color: '#9A948E',
                  marginTop: '0.75rem',
                  lineHeight: 1.6,
                }}
              >
                Prefer to chat on social media? Reach out on Facebook.
              </p>
              <a
                href="https://www.facebook.com/profile.php?id=61576289947542"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 text-xs tracking-widest uppercase border border-[#C9A84C]/30 text-[#C9A84C] px-4 py-2.5 hover:bg-[#C9A84C] hover:text-[#0D0D0D] transition-all duration-300"
                style={{ fontFamily: 'var(--font-inter), sans-serif', letterSpacing: '0.14em' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Facebook
              </a>
            </div>

            {/* Location */}
            <div
              style={{
                border: '1px solid rgba(201,168,76,0.12)',
                padding: '1.75rem',
                backgroundColor: '#0A0A0A',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-inter), sans-serif',
                  fontSize: '0.65rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: '#C9A84C',
                }}
              >
                Location
              </span>
              <p
                style={{
                  fontFamily: 'var(--font-cormorant), Georgia, serif',
                  fontSize: '1.2rem',
                  fontStyle: 'italic',
                  color: '#FAF6F0',
                  marginTop: '0.5rem',
                }}
              >
                Adrian, Michigan
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-inter), sans-serif',
                  fontSize: '0.8rem',
                  color: '#9A948E',
                  marginTop: '0.25rem',
                }}
              >
                Serving Lenawee County & surrounding areas
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
