@AGENTS.md

# ADWebDesign — Project CLAUDE.md

## Project Overview
Professional portfolio website for ADWebDesign, a local web design business based in Adrian, Michigan serving Lenawee County. Built with Next.js 16 App Router, TypeScript, and Tailwind CSS v4.

## Tech Stack
- **Framework**: Next.js 16.2.7 (App Router, Turbopack)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 (via `@tailwindcss/postcss`)
- **3D/WebGL**: Three.js v0.184 (used in ShaderIntro)
- **Fonts**: Cormorant Garamond (headings) + Inter (body) via `next/font/google`

## Brand Identity
| Token | Value | Usage |
|---|---|---|
| Black | `#0D0D0D` | Background |
| Gold | `#C9A84C` | Accents, CTAs, headings |
| Pink | `#CC919D` | Secondary accent |
| Cream | `#FAF6F0` | Body text |
| Cream Muted | `#9A948E` | Subtext |

## File Structure
```
app/
  layout.tsx          Root layout — fonts, metadata, Nav, Footer, ShaderIntro, CursorDot
  globals.css         Tailwind v4 @theme, keyframes, fade-up utility
  page.tsx            Hero page (client component — IntersectionObserver)
  portfolio/page.tsx  Portfolio grid — 1 live project + 4 Coming Soon cards
  pricing/page.tsx    Two pricing packages (Starter $300 / Professional $600)
  contact/page.tsx    Contact form + sidebar info
components/
  ShaderIntro.tsx     Three.js WebGL shader intro — 4 second fullscreen animation
  Nav.tsx             Responsive navigation with scroll-based transparency
  Footer.tsx          Footer with © 2026, Adrian MI, Isaiah 66:22
  CursorDot.tsx       Custom gold cursor dot + lagging ring
```

## Key Behaviors
- **Intro animation**: Shows once per session (sessionStorage key `adwd-intro-shown`). Full-screen Three.js shader with "Welcome to ADWebDesign" in gold italic. Fades out at 4 seconds.
- **Custom cursor**: Gold 6px dot + 28px lagging ring. All elements have `cursor: none`.
- **Scroll animations**: `.fade-up` class becomes `.fade-up.visible` via IntersectionObserver, transitioning opacity + translateY.
- **Nav**: Transparent at top, solid `rgba(13,13,13,0.95)` + blur when scrolled >40px.

## Live Project in Portfolio
- **Luscious Dessertz LLC** — `https://austin-git1.github.io/luscious-dessertz`
  - Tags: HTML · CSS · JavaScript · Responsive

## Business Info
- Owner: Austin Daniels
- Email: daniels.austin2029@gmail.com
- Facebook: https://www.facebook.com/profile.php?id=61576289947542
- Location: Adrian, Michigan (Lenawee County)

## Development
```bash
npm run dev    # Start dev server (Turbopack)
npm run build  # Production build
npm start      # Start production server
```
