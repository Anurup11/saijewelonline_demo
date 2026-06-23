'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

type Props = {
  href?: string;
  onClick?: () => void;
  variant?: 'solid' | 'outline' | 'outline-dark';
  children: React.ReactNode;
  className?: string;
};

export default function GoldButton({ href, onClick, variant = 'solid', children, className = '' }: Props) {
  const base =
    'shimmer-btn relative inline-flex items-center justify-center px-8 py-4 rounded-full font-body font-medium text-sm tracking-wide transition-all duration-300 cursor-pointer whitespace-nowrap select-none';

  const variants = {
    solid: 'bg-gold text-white hover:bg-gold-light',
    outline: 'border border-gold text-white hover:border-gold-light hover:text-gold-light',
    'outline-dark': 'border border-gold/70 text-charcoal hover:border-gold hover:text-gold hover:bg-gold/5',
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  const inner = (
    <motion.span
      className={classes}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      onClick={onClick}
    >
      {children}
    </motion.span>
  );

  if (href) {
    return <Link href={href}>{inner}</Link>;
  }
  return inner;
}
