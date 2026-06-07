import type { Metadata } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';
import ShaderIntro from '@/components/ShaderIntro';
import CursorDot from '@/components/CursorDot';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ADWebDesign | Local Web Design — Adrian, Michigan',
  description:
    'Professional web design for small businesses in Adrian, Michigan and Lenawee County. Affordable, responsive websites built with care.',
  keywords: ['web design', 'Adrian Michigan', 'Lenawee County', 'small business website', 'local web designer'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col">
        <ShaderIntro />
        <CursorDot />
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
