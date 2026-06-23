'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const EASE: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

/* ─── Animated number counter ─── */
function Counter({ target, inView, suffix = '' }: { target: number; inView: boolean; suffix?: string }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let frame: number;
    const start = performance.now();
    const duration = 1800;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(eased * target));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);
  return <>{value}{suffix}</>;
}

/* ─── Floating sparkle ─── */
function Sparkle({ x, y, delay, size = 10 }: { x: string; y: string; delay: number; size?: number }) {
  return (
    <motion.span
      className="absolute text-gold pointer-events-none select-none"
      style={{ left: x, top: y, fontSize: size }}
      initial={{ opacity: 0, y: 0, scale: 0, rotate: 0 }}
      animate={{
        opacity: [0, 1, 0.7, 0],
        y: [-4, -40, -70],
        scale: [0, 1.3, 0.8, 0],
        rotate: [0, 90, 200],
      }}
      transition={{
        delay,
        duration: 3,
        ease: 'easeOut',
        repeat: Infinity,
        repeatDelay: 4 + delay,
      }}
    >
      ✦
    </motion.span>
  );
}

/* ─── Single char slide-up ─── */
function RevealChar({ char, delay, inView }: { char: string; delay: number; inView: boolean }) {
  return (
    <span className="inline-block overflow-hidden" style={{ paddingBottom: '0.08em' }}>
      <motion.span
        className="inline-block"
        initial={{ y: '110%', opacity: 0 }}
        animate={inView ? { y: 0, opacity: 1 } : {}}
        transition={{ delay, duration: 0.55, ease: EASE }}
      >
        {char === ' ' ? ' ' : char}
      </motion.span>
    </span>
  );
}

const SPARKLES = [
  { x: '8%',  y: '20%', delay: 0.6,  size: 10 },
  { x: '88%', y: '15%', delay: 1.2,  size: 8  },
  { x: '5%',  y: '65%', delay: 1.8,  size: 9  },
  { x: '92%', y: '55%', delay: 0.9,  size: 7  },
  { x: '18%', y: '80%', delay: 2.1,  size: 8  },
  { x: '78%', y: '78%', delay: 1.5,  size: 10 },
  { x: '50%', y: '8%',  delay: 0.4,  size: 7  },
  { x: '35%', y: '90%', delay: 2.4,  size: 9  },
  { x: '65%', y: '12%', delay: 1.0,  size: 8  },
];

export default function SpotlightSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-120px' });

  /* Parallax on mandala */
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const mandalaY     = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const mandalaScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1.05, 0.9]);

  const omShantiChars = 'Om Shanti'.split('');

  return (
    <section
      ref={sectionRef}
      id="spotlight"
      className="relative py-16 sm:py-24 md:py-36 lg:py-44 px-4 sm:px-6 text-center overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #FFFFFF 0%, #FFFCE0 55%, #FFF8CC 100%)' }}
    >

      {/* ── Ambient gold glow pulse ── */}
      <div
        className="absolute inset-0 pointer-events-none glow-pulse"
        style={{
          background: 'radial-gradient(ellipse 65% 55% at 50% 50%, rgba(198,151,63,0.14), transparent)',
        }}
      />

      {/* ── Parallax mandala with path draw-in ── */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ y: mandalaY, scale: mandalaScale }}
        aria-hidden="true"
      >
        <motion.svg
          width="720" height="720" viewBox="0 0 700 700" fill="none"
          animate={{ rotate: 360 }}
          transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
        >
          {/* Circles draw in sequence */}
          {[{ r: 300, w: 1, delay: 0.2, dur: 2.8 }, { r: 220, w: 0.8, delay: 0.6, dur: 2.4 },
            { r: 140, w: 0.6, delay: 1.0, dur: 2.0 }, { r: 60,  w: 0.5, delay: 1.4, dur: 1.6 }].map(({ r, w, delay, dur }) => (
            <motion.circle
              key={r}
              cx={350} cy={350} r={r}
              stroke="#C6973F" strokeWidth={w} fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={inView ? { pathLength: 1, opacity: 0.13 } : {}}
              transition={{ duration: dur, ease: 'easeInOut', delay }}
            />
          ))}

          {/* Radial spokes */}
          {Array.from({ length: 16 }).map((_, i) => {
            const a = (i * 22.5 * Math.PI) / 180;
            return (
              <motion.line
                key={i}
                x1={350 + 60  * Math.cos(a)} y1={350 + 60  * Math.sin(a)}
                x2={350 + 300 * Math.cos(a)} y2={350 + 300 * Math.sin(a)}
                stroke="#C6973F" strokeWidth="0.5"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={inView ? { pathLength: 1, opacity: 0.09 } : {}}
                transition={{ duration: 1.5, ease: 'easeOut', delay: 1.6 + i * 0.04 }}
              />
            );
          })}

          {/* Petal ellipses */}
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i * 45 * Math.PI) / 180;
            const cx = 350 + 180 * Math.cos(a);
            const cy = 350 + 180 * Math.sin(a);
            return (
              <motion.ellipse
                key={i}
                cx={cx} cy={cy} rx="25" ry="45"
                stroke="#C6973F" strokeWidth="0.5" fill="none"
                transform={`rotate(${i * 45 + 90} ${cx} ${cy})`}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={inView ? { pathLength: 1, opacity: 0.1 } : {}}
                transition={{ duration: 1.8, ease: 'easeOut', delay: 2.2 + i * 0.08 }}
              />
            );
          })}
        </motion.svg>
      </motion.div>

      {/* ── Floating sparkles ── */}
      {SPARKLES.map((s, i) => <Sparkle key={i} {...s} />)}

      {/* ── Gold border rule lines ── */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent pointer-events-none" />

      {/* ── Main content ── */}
      <div className="relative z-10 max-w-3xl mx-auto">

        {/* Eyebrow with extending gold lines */}
        <div className="flex items-center justify-center gap-4 mb-8 sm:mb-10">
          <motion.div
            className="h-px bg-gradient-to-l from-gold to-transparent"
            initial={{ width: 0, opacity: 0 }}
            animate={inView ? { width: 60, opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.9, ease: EASE }}
          />
          <motion.span
            className="font-body text-gold-muted text-[0.65rem] sm:text-[0.7rem] font-medium tracking-[0.28em] uppercase whitespace-nowrap"
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.7, ease: EASE }}
          >
            Exclusively Ours
          </motion.span>
          <motion.div
            className="h-px bg-gradient-to-r from-gold to-transparent"
            initial={{ width: 0, opacity: 0 }}
            animate={inView ? { width: 60, opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.9, ease: EASE }}
          />
        </div>

        {/* "The Brahma Kumaris" — clip reveal */}
        <div className="overflow-hidden mb-1">
          <motion.p
            className="font-display font-light text-charcoal leading-tight"
            style={{ fontSize: 'clamp(1.9rem, 5vw, 4rem)' }}
            initial={{ y: '105%' }}
            animate={inView ? { y: 0 } : {}}
            transition={{ delay: 0.55, duration: 0.85, ease: EASE }}
          >
            The Brahma Kumaris
          </motion.p>
        </div>

        {/* "Collection" — clip reveal (slightly later) */}
        <div className="overflow-hidden mb-5 sm:mb-6">
          <motion.p
            className="font-display font-light text-charcoal leading-tight"
            style={{ fontSize: 'clamp(1.9rem, 5vw, 4rem)' }}
            initial={{ y: '105%' }}
            animate={inView ? { y: 0 } : {}}
            transition={{ delay: 0.75, duration: 0.85, ease: EASE }}
          >
            Collection
          </motion.p>
        </div>

        {/* ✦ ornament */}
        <motion.div
          className="flex items-center justify-center gap-5 mb-5 sm:mb-6"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={inView ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ delay: 1.0, duration: 0.7, ease: EASE }}
        >
          <div className="h-px w-16 sm:w-20 bg-gradient-to-r from-transparent to-gold/50" />
          <span className="text-gold/50 text-sm">✦</span>
          <div className="h-px w-16 sm:w-20 bg-gradient-to-l from-transparent to-gold/50" />
        </motion.div>

        {/* ── "Om Shanti" — letter-by-letter with gold shimmer ── */}
        <div
          className="flex items-center justify-center flex-wrap text-gold-shimmer mb-8 sm:mb-10"
          style={{ fontSize: 'clamp(2.2rem, 6vw, 4.8rem)', fontFamily: 'var(--font-cormorant)', fontWeight: 300, letterSpacing: '-0.01em', fontStyle: 'italic' }}
        >
          {omShantiChars.map((char, i) => (
            <RevealChar
              key={i}
              char={char}
              inView={inView}
              delay={1.1 + i * 0.06}
            />
          ))}
        </div>

        {/* Glow burst after "Om Shanti" appears */}
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 pointer-events-none rounded-full"
          style={{ width: 300, height: 80, top: '52%', filter: 'blur(40px)', background: 'radial-gradient(ellipse, rgba(198,151,63,0.35), transparent)' }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={inView ? { opacity: [0, 0.8, 0.3], scale: [0.6, 1.4, 1.0] } : {}}
          transition={{ delay: 1.75, duration: 1.4, ease: EASE }}
        />

        {/* Body paragraph — mask reveal */}
        <motion.div
          className="overflow-hidden mb-8 sm:mb-10"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1.85, duration: 0.9, ease: EASE }}
        >
          <p className="font-body font-light text-mist leading-relaxed text-sm sm:text-base max-w-lg mx-auto">
            India&rsquo;s most trusted source for certified Brahma Kumaris jewellery.
            From Shiv Baba rings to sacred badges — each piece carries the energy
            of divine devotion, crafted in 22K hallmarked gold and 925 silver.
          </p>
        </motion.div>

        {/* CTA — scale spring entrance */}
        <motion.div
          className="mb-8 sm:mb-10"
          initial={{ opacity: 0, scale: 0.82, y: 16 }}
          animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{ delay: 2.0, duration: 0.65, type: 'spring', stiffness: 200, damping: 18 }}
        >
          <a
            href="#collections"
            className="shimmer-btn inline-flex items-center gap-3 font-body text-[0.72rem] font-semibold text-charcoal bg-gold hover:bg-gold-light px-10 sm:px-12 py-3.5 tracking-[0.18em] uppercase transition-all duration-300 shadow-[0_6px_28px_rgba(198,151,63,0.45)]"
          >
            Explore BK Collection
            <span className="text-sm opacity-70">→</span>
          </a>
        </motion.div>

        {/* Stats — counter animation */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 2.2, duration: 0.7 }}
        >
          {[
            { target: 125, suffix: '', label: 'Gold Pieces' },
            { target: 77, suffix: '', label: 'Silver Pieces' },
          ].map(({ target, suffix, label }, i) => (
            <span key={label} className="font-body font-light text-mist text-xs tracking-[0.1em] uppercase flex items-center gap-1.5">
              {i > 0 && <span className="text-gold/30 mr-1.5">·</span>}
              <motion.span
                className="font-display font-medium text-gold-muted text-base"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 2.4 + i * 0.1 }}
              >
                <Counter target={target} inView={inView} suffix={suffix} />
              </motion.span>
              {' '}{label}
            </span>
          ))}
          <span className="text-gold/30 mx-1">·</span>
          <motion.span
            className="font-body font-light text-mist text-xs tracking-[0.1em] uppercase"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 2.6 }}
          >
            Ships Across India
          </motion.span>
        </motion.div>

      </div>
    </section>
  );
}
