'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import SectionHeader from './ui/SectionHeader';

const EASE: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

/* ─── Card hover spring ─── */
const cardHover = {
  y: -14,
  scale: 1.025,
  transition: { type: 'spring' as const, stiffness: 260, damping: 20 },
};

/* ─── Stagger container ─── */
const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

/* ─── Individual card entrance ─── */
const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE, delay } },
});

/* ─── Reusable tag pill ─── */
function Tag({ label, light = false }: { label: string; light?: boolean }) {
  return (
    <span
      className={`inline-block self-start font-body text-[0.6rem] font-medium tracking-[0.18em] uppercase px-3 py-1 rounded-full ${
        light ? 'bg-white/20 text-white backdrop-blur-sm' : 'bg-gold text-white'
      }`}
    >
      {label}
    </span>
  );
}

/* ─── Explore link ─── */
function ExploreLink({ light = false }: { light?: boolean }) {
  return (
    <a
      href="#"
      className={`font-body text-sm mt-3 inline-flex items-center gap-1.5 hover:gap-2.5 transition-all duration-200 group-hover:underline underline-offset-2 ${
        light ? 'text-gold-light' : 'text-gold'
      }`}
    >
      Explore <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
    </a>
  );
}

export default function CollectionsGrid() {
  return (
    <section id="collections" className="bg-white py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="Curated for You"
          title="Explore Our Collections"
          titleColor="charcoal"
          eyebrowColor="gold-muted"
          className="mb-8 sm:mb-14"
        />

        {/* ── Asymmetric bento grid ── */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5
                     lg:[grid-template-rows:220px_220px_200px]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={container}
        >

          {/* ── 1. BK GOLD — Hero, col 1, rows 1–2 ── */}
          <motion.div
            variants={fadeUp(0)}
            whileHover={cardHover}
            className="group relative rounded overflow-hidden cursor-pointer
                       shadow-[0_2px_20px_rgba(0,0,0,0.07)]
                       hover:shadow-[0_24px_60px_-4px_rgba(198,151,63,0.38)]
                       transition-shadow duration-500
                       min-h-[280px] sm:min-h-[320px] lg:min-h-0
                       sm:col-span-2 lg:col-span-1
                       lg:col-start-1 lg:row-start-1 lg:row-span-2"
            style={{
              background: 'linear-gradient(145deg, #7a4f0a 0%, #C6973F 40%, #E8C97A 65%, #A07830 100%)',
            }}
          >
            {/* Faint ॐ watermark */}
            <span
              className="absolute inset-0 flex items-center justify-center font-display text-white select-none pointer-events-none"
              style={{ fontSize: 'clamp(8rem,20vw,16rem)', opacity: 0.07, lineHeight: 1 }}
              aria-hidden="true"
            >
              ॐ
            </span>

            {/* Badge image — contained so the whole badge is visible */}
            <div className="absolute inset-0">
              <Image
                src="/images/22k-hallmarked-gold-Krishna-badge.jpg"
                alt="Brahma Kumaris Gold"
                fill
                sizes="(max-width:768px) 100vw, (max-width:1024px) 50vw, 33vw"
                className="object-contain object-center scale-75 group-hover:scale-[0.82] transition-transform duration-500"
              />
            </div>

            {/* Bottom gradient for text legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

            {/* Text */}
            <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col gap-1.5">
              <Tag label="BK SPIRITUAL" light />
              <h3
                className="font-display font-light text-white leading-tight mt-1"
                style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.9rem)' }}
              >
                Brahma Kumaris Gold
              </h3>
              <p className="font-body font-light text-white/55 text-sm">125 pieces</p>
              <ExploreLink light />
            </div>

            {/* Gold border on hover */}
            <div className="absolute inset-0 rounded ring-0 group-hover:ring-2 ring-gold/60 transition-all duration-300 pointer-events-none" />
          </motion.div>

          {/* ── 2. BK SILVER — col 2, row 1 ── */}
          <motion.div
            variants={fadeUp(0.1)}
            whileHover={cardHover}
            className="group relative rounded overflow-hidden cursor-pointer
                       shadow-[0_2px_20px_rgba(0,0,0,0.07)]
                       hover:shadow-[0_24px_60px_-4px_rgba(198,151,63,0.32)]
                       transition-shadow duration-500
                       min-h-[220px]
                       lg:col-start-2 lg:row-start-1"
          >
            <Image
              src="/images/IMG_20250908_131947-1536x1536.png"
              alt="Brahma Kumaris Silver"
              fill
              sizes="(max-width:768px) 100vw, (max-width:1024px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/15 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 flex flex-col gap-1">
              <Tag label="BK SPIRITUAL" light />
              <h3 className="font-display font-light text-white text-xl mt-1 leading-tight">Brahma Kumaris Silver</h3>
              <p className="font-body font-light text-white/50 text-xs">77 pieces</p>
              <ExploreLink light />
            </div>
            <div className="absolute inset-0 rounded ring-0 group-hover:ring-2 ring-gold/50 transition-all duration-300 pointer-events-none" />
          </motion.div>

          {/* ── 3. DIAMOND — col 3, row 1 ── */}
          <motion.div
            variants={fadeUp(0.2)}
            whileHover={cardHover}
            className="group relative rounded overflow-hidden cursor-pointer
                       shadow-[0_2px_20px_rgba(0,0,0,0.07)]
                       hover:shadow-[0_24px_60px_-4px_rgba(198,151,63,0.32)]
                       transition-shadow duration-500
                       min-h-[220px]
                       lg:col-start-3 lg:row-start-1"
          >
            {/* Warm backdrop for white-bg product image */}
            <div className="absolute inset-0" style={{ background: 'linear-gradient(145deg, #f8f4ec 0%, #fdf8f0 50%, #f5eedf 100%)' }} />
            <Image
              src="/images/db74.png"
              alt="Diamond Jewellery"
              fill
              sizes="(max-width:768px) 100vw, (max-width:1024px) 50vw, 33vw"
              className="object-contain group-hover:scale-110 transition-transform duration-600 p-4"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 flex flex-col gap-1">
              <Tag label="DIAMONDS" light />
              <h3 className="font-display font-light text-white text-xl mt-1 leading-tight">Diamond Jewellery</h3>
              <p className="font-body font-light text-white/50 text-xs">39 pieces</p>
              <ExploreLink light />
            </div>
            <div className="absolute inset-0 rounded ring-0 group-hover:ring-2 ring-gold/50 transition-all duration-300 pointer-events-none" />
          </motion.div>

          {/* ── 4. GEMSTONES — col 2, row 2 ── */}
          <motion.div
            variants={fadeUp(0.3)}
            whileHover={cardHover}
            className="group relative rounded overflow-hidden cursor-pointer
                       shadow-[0_2px_20px_rgba(0,0,0,0.07)]
                       hover:shadow-[0_24px_60px_-4px_rgba(198,151,63,0.32)]
                       transition-shadow duration-500
                       min-h-[220px]
                       lg:col-start-2 lg:row-start-2"
          >
            <Image
              src="/images/col-gemstones.webp"
              alt="Certified Gemstones"
              fill
              sizes="(max-width:768px) 100vw, (max-width:1024px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 flex flex-col gap-1">
              <Tag label="GEMSTONES" light />
              <h3 className="font-display font-light text-white text-xl mt-1 leading-tight">Certified Gemstones</h3>
              <p className="font-body font-light text-white/50 text-xs">95 pieces</p>
              <ExploreLink light />
            </div>
            <div className="absolute inset-0 rounded ring-0 group-hover:ring-2 ring-gold/50 transition-all duration-300 pointer-events-none" />
          </motion.div>

          {/* ── 5. GOLD JEWELLERY — col 3, row 2 ── */}
          <motion.div
            variants={fadeUp(0.4)}
            whileHover={cardHover}
            className="group relative rounded overflow-hidden cursor-pointer
                       shadow-[0_2px_20px_rgba(0,0,0,0.07)]
                       hover:shadow-[0_24px_60px_-4px_rgba(198,151,63,0.32)]
                       transition-shadow duration-500
                       min-h-[220px]
                       lg:col-start-3 lg:row-start-2"
          >
            <div className="absolute inset-0" style={{ background: 'linear-gradient(145deg, #fdf9f0 0%, #faf5e8 50%, #f5eedc 100%)' }} />
            <Image
              src="/images/ChatGPT-Image-May-9-2026-12_35_47-PM.png"
              alt="Gold Jewellery"
              fill
              sizes="(max-width:768px) 100vw, (max-width:1024px) 50vw, 33vw"
              className="object-contain group-hover:scale-110 transition-transform duration-600 p-4"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 flex flex-col gap-1">
              <Tag label="22K GOLD" light />
              <h3 className="font-display font-light text-white text-xl mt-1 leading-tight">Gold Jewellery</h3>
              <p className="font-body font-light text-white/50 text-xs">53 pieces</p>
              <ExploreLink light />
            </div>
            <div className="absolute inset-0 rounded ring-0 group-hover:ring-2 ring-gold/50 transition-all duration-300 pointer-events-none" />
          </motion.div>

          {/* ── 6. SILVER JEWELLERY — col 1, row 3 ── */}
          <motion.div
            variants={fadeUp(0.5)}
            whileHover={cardHover}
            className="group relative rounded overflow-hidden cursor-pointer
                       shadow-[0_2px_20px_rgba(0,0,0,0.07)]
                       hover:shadow-[0_24px_60px_-4px_rgba(198,151,63,0.32)]
                       transition-shadow duration-500
                       min-h-[200px]
                       lg:col-start-1 lg:row-start-3"
          >
            <Image
              src="/images/col-silver.jpeg"
              alt="Silver Jewellery"
              fill
              sizes="(max-width:768px) 100vw, (max-width:1024px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 flex flex-col gap-1">
              <Tag label="925 SILVER" light />
              <h3 className="font-display font-light text-white text-xl mt-1 leading-tight">Silver Jewellery</h3>
              <p className="font-body font-light text-white/50 text-xs">157 pieces</p>
              <ExploreLink light />
            </div>
            <div className="absolute inset-0 rounded ring-0 group-hover:ring-2 ring-gold/50 transition-all duration-300 pointer-events-none" />
          </motion.div>

          {/* ── 7. GOLD GIFTS — wide, col 2–3, row 3 ── */}
          <motion.div
            variants={fadeUp(0.6)}
            whileHover={cardHover}
            className="group relative rounded overflow-hidden cursor-pointer
                       shadow-[0_2px_20px_rgba(0,0,0,0.08)]
                       hover:shadow-[0_24px_60px_-4px_rgba(198,151,63,0.35)]
                       transition-shadow duration-500
                       min-h-[200px] sm:col-span-2
                       lg:col-start-2 lg:col-span-2 lg:row-start-3
                       flex flex-col md:flex-row"
            style={{ background: '#1C1C1C' }}
          >
            {/* Left — image panel with warm backing for white-bg product */}
            <div className="relative w-full md:w-2/5 min-h-[200px] md:min-h-0 shrink-0 overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #FFF8E8 0%, #F5EDD8 100%)' }}>
              <Image
                src="/images/Copilot_20260503_195842.png"
                alt="Gold Gifts — Heart Pendant"
                fill
                sizes="(max-width:1024px) 100vw, 40vw"
                className="object-contain group-hover:scale-110 transition-transform duration-600 p-6"
              />
              {/* Fade right into dark bg on desktop */}
              <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#1C1C1C]" />
            </div>

            {/* Right — text panel */}
            <div className="relative z-10 flex flex-col justify-center px-8 py-7 lg:py-0 lg:w-3/5">
              {/* Large faint symbol */}
              <span
                className="absolute right-6 top-1/2 -translate-y-1/2 font-display text-gold select-none pointer-events-none"
                style={{ fontSize: '7rem', opacity: 0.06, lineHeight: 1 }}
                aria-hidden="true"
              >
                ✦
              </span>

              <div className="relative flex flex-col gap-2">
                <Tag label="GIFTING" light />
                <h3
                  className="font-display font-light text-white leading-tight mt-1"
                  style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)' }}
                >
                  Gold Gifts
                </h3>
                <p className="font-body font-light text-white/45 text-sm">
                  Curated gifting pieces in 22K hallmarked gold — crafted for every sacred occasion.
                </p>
                <p className="font-body font-light text-white/35 text-xs mt-0.5">17 pieces</p>
                <ExploreLink light />
              </div>
            </div>

            <div className="absolute inset-0 rounded ring-0 group-hover:ring-2 ring-gold/50 transition-all duration-300 pointer-events-none" />
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
