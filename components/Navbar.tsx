'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

const navLinks = [
  { label: 'Collections', href: '#collections' },
  { label: 'BK Spiritual', href: '#spotlight' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#footer' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 md:px-12 h-16 sm:h-18 md:h-20 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.15)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: scrolled
            ? '1px solid rgba(198,151,63,0.18)'
            : '1px solid rgba(198,151,63,0.12)',
          boxShadow: scrolled ? '0 2px 28px rgba(198,151,63,0.08)' : 'none',
        }}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
      >
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-none shrink-0" aria-label="Shree Sai Jewellers home">
          <span className="font-display text-charcoal font-medium text-lg md:text-xl tracking-tight">शree Sai</span>
          <span className="font-body text-gold-muted text-[0.5rem] tracking-[0.2em] uppercase mt-0.5 hidden sm:block">Jewellers</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-body text-sm font-light text-charcoal/75 hover:text-gold transition-colors duration-200 tracking-wide whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Visit Store CTA — always visible */}
        <div className="hidden md:flex items-center">
          <a
            href="https://saijewelonline.com"
            target="_blank"
            rel="noopener noreferrer"
            className="shimmer-btn font-body text-[0.68rem] font-semibold text-charcoal bg-gold hover:bg-gold-light px-5 sm:px-6 py-2.5 tracking-[0.16em] uppercase transition-all duration-300 whitespace-nowrap shadow-[0_3px_18px_rgba(198,151,63,0.45)] hover:shadow-[0_6px_28px_rgba(198,151,63,0.55)]"
          >
            Visit Store
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          <motion.span
            className="block w-6 h-0.5 bg-charcoal origin-center"
            animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="block w-6 h-0.5 bg-charcoal"
            animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.2 }}
          />
          <motion.span
            className="block w-6 h-0.5 bg-charcoal origin-center"
            animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
          />
        </button>
      </motion.header>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-white flex flex-col items-center justify-center"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
          >
            <div className="absolute inset-0 bg-warm opacity-60 pointer-events-none" />
            <nav className="relative flex flex-col items-center gap-6 sm:gap-8 px-6 w-full max-w-sm">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={closeMenu}
                  className="font-display text-charcoal text-3xl sm:text-4xl font-light hover:text-gold transition-colors duration-200 text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="https://saijewelonline.com"
                target="_blank"
                rel="noopener noreferrer"
                className="shimmer-btn mt-4 font-body text-[0.68rem] font-semibold text-charcoal bg-gold hover:bg-gold-light px-10 py-3.5 tracking-[0.16em] uppercase shadow-[0_3px_18px_rgba(198,151,63,0.45)]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                Visit Store
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
