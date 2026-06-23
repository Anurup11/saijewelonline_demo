'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import GoldButton from './ui/GoldButton';

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const EASE: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

const word = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
};

function AnimatedWords({ text, className }: { text: string; className?: string }) {
  return (
    <motion.span className={`inline-flex flex-wrap gap-x-2 sm:gap-x-3 ${className ?? ''}`} variants={container}>
      {text.split(' ').map((w, i) => (
        <motion.span key={i} variants={word} className="inline-block">
          {w}
        </motion.span>
      ))}
    </motion.span>
  );
}

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100dvh] flex items-center overflow-hidden bg-[#FFFCE0]"
      aria-label="Hero"
    >
      {/* Hero image — full bleed, parallax */}
      <motion.div className="absolute inset-0 w-full h-full" style={{ y: imgY }}>
        <Image
          src="/images/hero-banner.png"
          alt="Shree Sai Jewellers — woman wearing 22K gold temple jewellery"
          fill
          priority
          sizes="100vw"
          /* Mobile: center the woman; desktop: anchor right */
          className="object-cover object-[70%_center] md:object-[65%_center]"
          quality={95}
        />
      </motion.div>

      {/* Gradient overlay
          Mobile:  stronger warm veil covering the whole image for text contrast
          Desktop: left-to-right fade exposing the woman on the right             */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: [
            /* Mobile-first: strong warm veil left, fades right */
            'linear-gradient(to right,',
            '  rgba(255,252,224,0.96) 0%,',
            '  rgba(255,252,224,0.85) 40%,',
            '  rgba(255,252,224,0.40) 60%,',
            '  rgba(255,252,224,0.06) 80%,',
            '  transparent 100%)',
          ].join(''),
        }}
      />
      {/* Bottom vignette for scroll indicator readability */}
      <div className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none"
        style={{ background: 'linear-gradient(to top, rgba(255,252,224,0.6), transparent)' }} />

      {/* Gold rule lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gold/20 pointer-events-none z-10" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gold/20 pointer-events-none z-10" />

      {/* ── Content ── */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 md:px-12 pt-20 sm:pt-24 pb-16">
        <div className="max-w-xs sm:max-w-sm md:max-w-lg xl:max-w-xl">

          {/* Eyebrow */}
          <motion.p
            className="font-body text-gold-muted text-[0.6rem] sm:text-[0.7rem] tracking-[0.2em] sm:tracking-[0.25em] uppercase mb-4 sm:mb-7"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Abu Road · Rajasthan · Est. 2021
          </motion.p>

          {/* Headline */}
          <motion.h1
            className="font-display font-light leading-[1.05] mb-3 sm:mb-4"
            style={{ fontSize: 'clamp(2.2rem, 6vw, 5.5rem)', letterSpacing: '-0.02em' }}
            initial="hidden"
            animate="visible"
            variants={container}
            transition={{ delay: 0.5 }}
          >
            <AnimatedWords text="Where Devotion" className="text-charcoal" />
            <br />
            <AnimatedWords text="Meets Craftsmanship" className="text-gold" />
          </motion.h1>

          {/* Gold divider */}
          <motion.div
            className="w-10 sm:w-14 h-px bg-gold mb-4 sm:mb-6"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6, ease: EASE }}
            style={{ originX: 0 }}
          />

          {/* Sub-description */}
          <motion.p
            className="font-body font-light text-charcoal/70 text-xs sm:text-sm md:text-base tracking-wide leading-relaxed mb-6 sm:mb-10 max-w-[26rem]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.8 }}
          >
            22K Hallmarked Gold · 925 Silver · Diamonds · Gemstones
            <span className="hidden sm:inline"><br /></span>
            <span className="sm:hidden"> · </span>
            Exclusive Brahma Kumaris Spiritual Jewellery
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col xs:flex-row sm:flex-row items-start sm:items-center gap-3 sm:gap-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.7, duration: 0.6 }}
          >
            <GoldButton href="#collections" variant="solid" className="text-xs sm:text-sm px-5 sm:px-8 py-3 sm:py-4">
              Explore Collections
            </GoldButton>
            <GoldButton href="#spotlight" variant="outline-dark" className="text-xs sm:text-sm px-5 sm:px-8 py-3 sm:py-4">
              BK Spiritual →
            </GoldButton>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 hidden sm:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.55 }}
        transition={{ delay: 2.3, duration: 0.8 }}
        aria-hidden="true"
      >
        <div className="w-px h-8 sm:h-10 bg-gold/60 animate-pulse" />
        <span
          className="font-body text-[0.6rem] text-gold-muted tracking-[0.3em] uppercase"
          style={{ writingMode: 'vertical-rl' }}
        >
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
