'use client';

import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Image from 'next/image';
import SectionHeader from './ui/SectionHeader';

type Product = {
  name: string;
  price: string;
  category: string;
  image: string;
};

const products: Product[] = [
  {
    name: '22K Gold Shiv Baba Spiritual Ring',
    price: '₹65,000',
    category: 'BK Gold Rings',
    image: '/images/IMG_20250908_131947-1536x1536.png',
  },
  {
    name: '22K Gold Om Shanti Badge',
    price: '₹1,17,000',
    category: 'BK Gold Badges',
    image: '/images/22k-hallmarked-gold-Krishna-badge.jpg',
  },
  {
    name: '22K Gold BK Pendant',
    price: '₹58,000',
    category: 'BK Gold Pendants',
    image: '/images/BCO.cecdc509-6921-4543-bf92-49fd83fcd987.png',
  },
  {
    name: 'Gold Rakhi Bracelet BK Design',
    price: '₹80,000',
    category: 'BK Gold Bracelets',
    image: '/images/IMG_20250904_170652-1536x1536.png',
  },
  {
    name: '925 Silver BK Badge — Om Shanti',
    price: '₹3,999',
    category: 'BK Silver Badges',
    image: '/images/td.png',
  },
  {
    name: '22K Gold Heart Shape BK Ring',
    price: '₹41,862',
    category: 'BK Gold Rings',
    image: '/images/p2-1024x1024.jpg',
  },
];

/**
 * Each product has a unique hover motion signature —
 * rings rotate, pendants swing, badges rise, bracelets arc.
 * All spring back to origin on mouse-leave.
 */
const productMotion = [
  // Ring: swings in from bottom-left, tilts counter-clockwise
  { rotate: -12, x: -8, y: -20, scale: 1.14, origin: '60% 80%' },
  // Badge: rises straight up from below
  { rotate: 0, x: 0, y: -24, scale: 1.1, origin: '50% 100%' },
  // Pendant: sways in from upper-right, slight clockwise tilt
  { rotate: 9, x: 10, y: -16, scale: 1.13, origin: '40% 20%' },
  // Bracelet: arcs in from lower-right
  { rotate: -7, x: -6, y: -18, scale: 1.12, origin: '70% 90%' },
  // Silver badge: spins in from the right
  { rotate: 11, x: 12, y: -12, scale: 1.15, origin: '20% 50%' },
  // Heart ring: tilts left, enters from top
  { rotate: -9, x: -10, y: -22, scale: 1.13, origin: '55% 10%' },
];

const SPRING_CONFIG = { type: 'spring' as const, stiffness: 180, damping: 16 };
const TILT_SPRING  = { stiffness: 360, damping: 28 };

function ProductCard({ product, index }: { product: Product; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const motion_cfg = productMotion[index % productMotion.length];

  /* ── Mouse-tracking 3D tilt ── */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), TILT_SPRING);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]),  TILT_SPRING);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width  - 0.5);
    my.set((e.clientY - r.top)  / r.height - 0.5);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
    setHovered(false);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onHoverStart={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      /* Scroll entrance */
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.09, duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
      /* 3-D tilt driven by mouse */
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={`
        group relative flex-none w-56 sm:w-64 md:w-72 rounded cursor-pointer
        bg-warm border border-gold/15
        transition-[border-color,box-shadow] duration-500
        ${hovered
          ? 'border-gold/55 shadow-[0_22px_55px_-6px_rgba(198,151,63,0.35)]'
          : 'shadow-[0_2px_18px_rgba(0,0,0,0.06)]'
        }
      `}
    >
      {/* ── Image zone ── */}
      <div className="relative overflow-hidden rounded-t" style={{ aspectRatio: '3/4' }}>

        {/* Fallback gradient */}
        <div
          className="absolute inset-0 -z-10"
          style={{ background: 'linear-gradient(135deg, #FFF8E0 0%, #F5E8B0 60%, #C6973F 100%)' }}
        />

        {/* Product image — unique motion per card */}
        <motion.div
          className="absolute inset-0"
          animate={
            hovered
              ? {
                  rotate:  motion_cfg.rotate,
                  x:       motion_cfg.x,
                  y:       motion_cfg.y,
                  scale:   motion_cfg.scale,
                  originX: motion_cfg.origin.split(' ')[0],
                  originY: motion_cfg.origin.split(' ')[1],
                }
              : { rotate: 0, x: 0, y: 0, scale: 1 }
          }
          transition={SPRING_CONFIG}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 256px, 288px"
            className="object-cover"
            quality={90}
          />
        </motion.div>

        {/* Gold shimmer sweep on hover */}
        {hovered && (
          <motion.div
            className="absolute inset-0 pointer-events-none overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute top-0 bottom-0 w-1/3 -skew-x-12"
              style={{
                background:
                  'linear-gradient(90deg, transparent, rgba(232,201,122,0.28), transparent)',
              }}
              initial={{ x: '-100%' }}
              animate={{ x: '400%' }}
              transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            />
          </motion.div>
        )}

        {/* Soft gold halo that glows on hover */}
        <div
          className={`
            absolute inset-0 pointer-events-none transition-opacity duration-500 rounded-t
            ${hovered ? 'opacity-100' : 'opacity-0'}
          `}
          style={{
            boxShadow: 'inset 0 0 40px rgba(198,151,63,0.18)',
          }}
        />

        {/* Price badge */}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-charcoal font-body font-medium text-xs px-3 py-1.5 rounded-full tracking-wide border border-gold/20 z-10">
          {product.price}
        </div>
      </div>

      {/* ── Card info ── */}
      <div className="p-5 flex flex-col gap-1.5">
        <p className="font-body text-mist text-[0.65rem] tracking-[0.12em] uppercase">
          {product.category}
        </p>
        <h3 className="font-display font-medium text-charcoal text-base leading-snug">
          {product.name}
        </h3>
        <motion.a
          href="#"
          className="font-body text-gold text-xs mt-2 inline-flex items-center gap-1 hover:underline underline-offset-2 tracking-wide w-fit"
          animate={hovered ? { x: 4 } : { x: 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        >
          View Details →
        </motion.a>
      </div>
    </motion.div>
  );
}

export default function FeaturedProducts() {
  return (
    <section className="bg-white py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          title="Crafted with Devotion"
          titleColor="charcoal"
          align="left"
          className="mb-8 sm:mb-12"
        />

        <div
          className="flex gap-4 sm:gap-6 overflow-x-auto scrollbar-hide pb-6 -mx-1 px-1"
          style={{ perspective: '1200px' }}
        >
          {products.map((p, i) => (
            <ProductCard key={p.name} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
