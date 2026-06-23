'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const EASE: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const stats = [
  { number: '500+', label: 'Spiritual Pieces' },
  { number: '22K', label: 'BIS Hallmarked' },
  { number: '3+', label: 'Years of Trust' },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-warm py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 lg:gap-24 items-center">

        {/* Left — Story */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.span
            variants={fadeUp}
            className="font-body text-gold text-[0.7rem] font-medium tracking-[0.2em] uppercase"
          >
            Our Story
          </motion.span>

          <motion.h2
            variants={fadeUp}
            className="font-display font-normal text-charcoal mt-3 leading-tight"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}
          >
            A Legacy of Divine Craftsmanship
          </motion.h2>

          <motion.p variants={fadeUp} className="font-body font-light text-charcoal/80 leading-relaxed mt-6 text-base">
            Rooted in the spiritual heartland of Abu Road, Shree Sai Jewellers has been
            crafting jewellery that transcends adornment. Each piece is an expression of
            devotion — hallmarked for purity, handcrafted for eternity.
          </motion.p>

          <motion.p variants={fadeUp} className="font-body font-light text-charcoal/80 leading-relaxed mt-4 text-base">
            We are India&rsquo;s trusted destination for Brahma Kumaris spiritual jewellery —
            from Om Shanti badges and Shiv Baba rings to sacred pendants and bracelets —
            all in 22K hallmarked gold and 925 silver.
          </motion.p>

          {/* Stats */}
          <motion.div
            variants={fadeUp}
            className="grid grid-cols-3 gap-4 mt-10 pt-8 border-t border-gold/20"
          >
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-1">
                <span
                  className="font-display font-medium text-gold leading-none"
                  style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}
                >
                  {s.number}
                </span>
                <span className="font-body text-mist text-[0.7rem] tracking-[0.1em] uppercase">
                  {s.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right — Image in decorative frame */}
        <motion.div
          className="relative flex items-center justify-center h-[300px] sm:h-[380px] md:h-[420px] lg:h-[520px]"
          initial={{ opacity: 0, rotate: -4, scale: 0.95 }}
          whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          {/* Outer rotated gold border frame */}
          <div
            className="absolute inset-6 border border-gold/50 rounded-sm pointer-events-none z-20"
            style={{ transform: 'rotate(-2deg)' }}
          />

          {/* Image container — slightly inset, fills the frame area */}
          <div className="absolute inset-8 rounded-sm overflow-hidden shadow-[0_20px_60px_rgba(198,151,63,0.18)]">
            <Image
              src="/images/about-jewellery.jpg"
              alt="Exquisite gold and pearl bridal jewellery by Shree Sai Jewellers"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top"
              quality={90}
            />
            {/* Subtle warm vignette at bottom to float the overlay card */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(to top, rgba(28,28,28,0.55) 0%, transparent 45%)',
              }}
            />
          </div>

          {/* Overlay info card — bottom-left of the image */}
          <div className="absolute bottom-8 sm:bottom-10 left-6 sm:left-10 z-30 bg-white/90 backdrop-blur-sm border border-gold/30 rounded-sm px-3 sm:px-5 py-2.5 sm:py-4 shadow-lg">
            <p className="font-sc text-gold text-sm tracking-widest uppercase">Brahma Kumaris Inspired</p>
            <p className="font-body font-light text-charcoal/70 text-xs mt-1 tracking-wide">Gold &amp; Silver Jewellery</p>
          </div>

          {/* Corner gold accent dots */}
          <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-gold opacity-50 z-20" />
          <div className="absolute bottom-4 left-4 w-1.5 h-1.5 rounded-full bg-gold opacity-40 z-20" />
        </motion.div>

      </div>
    </section>
  );
}
