'use client';

import { motion } from 'framer-motion';

type Props = {
  eyebrow?: string;
  title: string;
  titleColor?: 'charcoal' | 'ivory';
  eyebrowColor?: 'gold' | 'gold-muted';
  align?: 'left' | 'center';
  className?: string;
};

const EASE: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export default function SectionHeader({
  eyebrow,
  title,
  titleColor = 'charcoal',
  eyebrowColor = 'gold',
  align = 'center',
  className = '',
}: Props) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start';
  const titleColors = { charcoal: 'text-charcoal', ivory: 'text-charcoal' };
  const eyebrowColors = { gold: 'text-gold', 'gold-muted': 'text-gold-muted' };

  return (
    <motion.div
      className={`flex flex-col gap-3 ${alignClass} ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
    >
      {eyebrow && (
        <motion.span
          variants={fadeUp}
          className={`font-body text-[0.7rem] font-medium tracking-[0.2em] uppercase ${eyebrowColors[eyebrowColor]}`}
        >
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        variants={fadeUp}
        className={`font-display font-normal leading-tight ${titleColors[titleColor]}`}
        style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
      >
        {title}
      </motion.h2>
    </motion.div>
  );
}
