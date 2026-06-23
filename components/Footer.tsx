'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  IconBrandWhatsapp,
  IconBrandInstagram,
  IconMapPin,
  IconClock,
  IconMail,
  IconPhone,
} from '@tabler/icons-react';

const collections = [
  { label: 'BK Gold Jewellery', href: '#collections' },
  { label: 'BK Silver Jewellery', href: '#collections' },
  { label: 'Diamond Jewellery', href: '#collections' },
  { label: 'Certified Gemstones', href: '#collections' },
  { label: 'Gold Jewellery', href: '#collections' },
  { label: 'Silver Jewellery', href: '#collections' },
  { label: 'Gold Gifts', href: '#collections' },
];

const quickLinks = [
  { label: 'Our Story', href: '#about' },
  { label: 'BK Spiritual Collection', href: '#spotlight' },
  { label: 'Bestsellers', href: '#' },
  { label: 'New Arrivals', href: '#' },
  { label: 'saijewelonline.com', href: 'https://saijewelonline.com' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <footer id="footer" className="bg-warm overflow-hidden">

      {/* ── ZONE 1: Brand Statement ── */}
      <div className="relative border-t border-gold/25 pt-12 sm:pt-16 md:pt-20 pb-10 sm:pb-16 px-4 sm:px-6 text-center overflow-hidden">
        {/* Faint Om watermark */}
        <span
          className="absolute inset-0 flex items-center justify-center font-display text-gold select-none pointer-events-none"
          style={{ fontSize: 'clamp(16rem, 40vw, 28rem)', opacity: 0.04, lineHeight: 1 }}
          aria-hidden="true"
        >
          ॐ
        </span>

        <motion.div
          className="relative z-10 flex flex-col items-center gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.p
            variants={fadeUp}
            className="font-body text-gold-muted text-[0.65rem] tracking-[0.3em] uppercase"
          >
            Abu Road · Rajasthan · Est. 2021
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="font-display font-light text-charcoal leading-none"
            style={{ fontSize: 'clamp(1.8rem, 6vw, 6rem)', letterSpacing: '-0.01em' }}
          >
            शree Sai Jewellers
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="font-display italic text-gold text-lg md:text-xl font-light"
          >
            Where Devotion Meets Craftsmanship
          </motion.p>

          {/* Social icons */}
          <motion.div variants={fadeUp} className="flex items-center gap-4 mt-2">
            <a
              href="https://wa.me/91XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="group w-11 h-11 rounded-full border border-gold/35 flex items-center justify-center text-mist hover:text-gold hover:border-gold hover:bg-gold/5 transition-all duration-200"
            >
              <IconBrandWhatsapp size={20} stroke={1.5} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="group w-11 h-11 rounded-full border border-gold/35 flex items-center justify-center text-mist hover:text-gold hover:border-gold hover:bg-gold/5 transition-all duration-200"
            >
              <IconBrandInstagram size={20} stroke={1.5} />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* ── Ornamental Divider ── */}
      <div className="flex items-center gap-4 px-6 md:px-16">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gold/30" />
        <span className="text-gold text-lg font-display opacity-60 leading-none">✦</span>
        <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gold/30" />
      </div>

      {/* ── ZONE 2: 4-Column Links ── */}
      <div className="px-4 sm:px-6 md:px-16 py-10 sm:py-16 md:py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-10">

          {/* Col 1 — Collections */}
          <div>
            <h3 className="font-body text-[0.65rem] font-medium tracking-[0.22em] uppercase text-gold mb-6">
              Collections
            </h3>
            <ul className="flex flex-col gap-3.5">
              {collections.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    className="font-body font-light text-charcoal/65 text-sm hover:text-gold transition-colors duration-200 hover:translate-x-0.5 inline-block"
                  >
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 2 — Quick Links */}
          <div>
            <h3 className="font-body text-[0.65rem] font-medium tracking-[0.22em] uppercase text-gold mb-6">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3.5">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target={l.href.startsWith('http') ? '_blank' : undefined}
                    rel={l.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="font-body font-light text-charcoal/65 text-sm hover:text-gold transition-colors duration-200 inline-block"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Contact */}
          <div>
            <h3 className="font-body text-[0.65rem] font-medium tracking-[0.22em] uppercase text-gold mb-6">
              Get in Touch
            </h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <IconMapPin size={15} stroke={1.5} className="text-gold mt-0.5 shrink-0" />
                <span className="font-body font-light text-charcoal/65 text-sm leading-relaxed">
                  Abu Road, Sirohi,<br />Rajasthan 307026, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <IconPhone size={15} stroke={1.5} className="text-gold shrink-0" />
                <a
                  href="https://wa.me/91XXXXXXXXXX"
                  className="font-body font-light text-charcoal/65 text-sm hover:text-gold transition-colors duration-200"
                >
                  +91 XXXXX XXXXX
                </a>
              </li>
              <li className="flex items-center gap-3">
                <IconMail size={15} stroke={1.5} className="text-gold shrink-0" />
                <a
                  href="mailto:saijewelonline@gmail.com"
                  className="font-body font-light text-charcoal/65 text-sm hover:text-gold transition-colors duration-200"
                >
                  saijewelonline@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <IconClock size={15} stroke={1.5} className="text-gold mt-0.5 shrink-0" />
                <span className="font-body font-light text-charcoal/65 text-sm leading-relaxed">
                  Mon – Sat: 10:00 am – 8:00 pm<br />
                  <span className="text-mist/60 text-xs">Sunday: By Appointment</span>
                </span>
              </li>
            </ul>
          </div>

          {/* Col 4 — Newsletter */}
          <div>
            <h3 className="font-body text-[0.65rem] font-medium tracking-[0.22em] uppercase text-gold mb-6">
              Stay Connected
            </h3>
            <p className="font-body font-light text-charcoal/65 text-sm leading-relaxed mb-5">
              Be the first to know about new arrivals, exclusive pieces, and spiritual jewellery launches.
            </p>

            {submitted ? (
              <div className="border border-gold/30 rounded-2xl px-5 py-4 text-center bg-white/60">
                <p className="font-display text-gold text-lg">Thank you ✦</p>
                <p className="font-body font-light text-mist text-xs mt-1">You&rsquo;re now connected with us.</p>
              </div>
            ) : (
              <div className="flex flex-col gap-2.5">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full bg-white border border-gold/25 rounded-full px-5 py-3.5 font-body font-light text-charcoal text-sm placeholder:text-mist/50 focus:outline-none focus:border-gold/50 transition-colors duration-200"
                />
                <button
                  type="button"
                  onClick={() => email && setSubmitted(true)}
                  className="shimmer-btn w-full bg-gold text-white font-body font-medium text-sm px-5 py-3.5 rounded-full hover:bg-gold-light transition-colors duration-200"
                >
                  Subscribe
                </button>
              </div>
            )}

            <div className="mt-4">
              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full border border-[#25D366]/40 text-[#18a34a] hover:border-[#25D366] hover:bg-[#25D366]/5 font-body text-sm font-medium px-5 py-3.5 rounded-full transition-all duration-200"
              >
                <IconBrandWhatsapp size={17} stroke={1.5} />
                Chat on WhatsApp
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* ── ZONE 3: Trust Strip ── */}
      <div className="border-t border-gold/15 border-b border-b-gold/15 py-8 px-6 md:px-16 bg-white/40">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-center">
          {[
            '✦  BIS Hallmarked Gold',
            '✦  925 Silver Certified',
            '✦  Pan-India Delivery',
            '✦  WhatsApp Support',
            '✦  Brahma Kumaris Authorised',
          ].map((item) => (
            <span key={item} className="font-body text-mist text-[0.7rem] tracking-[0.15em] uppercase">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ── ZONE 4: Legal Bar ── */}
      <div className="px-4 sm:px-6 md:px-16 py-5 sm:py-7">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body font-light text-mist/60 text-xs tracking-wide">
            © 2025 Shree Sai Jewellers. All rights reserved.
          </p>
          <p className="font-body font-light text-mist/60 text-xs tracking-wide">
            Crafted with care by{' '}
            <a
              href="https://zappizo.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-muted hover:text-gold transition-colors duration-200 underline underline-offset-2 font-medium"
            >
              Zappizo LLP
            </a>
            {' '}·{' '}
            <a
              href="https://zappizo.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-muted hover:text-gold transition-colors duration-200"
            >
              zappizo.com
            </a>
          </p>
        </div>
      </div>

    </footer>
  );
}
