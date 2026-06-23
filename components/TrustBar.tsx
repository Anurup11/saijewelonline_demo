'use client';

import { motion } from 'framer-motion';
import {
  IconMedal,
  IconShieldCheck,
  IconTruckDelivery,
  IconBrandWhatsapp,
} from '@tabler/icons-react';

const signals = [
  {
    Icon: IconMedal,
    title: 'BIS Hallmarked',
    subtitle: 'All gold jewellery certified under BIS standards',
  },
  {
    Icon: IconShieldCheck,
    title: 'Secure Shopping',
    subtitle: 'Your information and payments are always protected',
  },
  {
    Icon: IconTruckDelivery,
    title: 'Pan-India Delivery',
    subtitle: 'We deliver to every corner of India, safely packed',
  },
  {
    Icon: IconBrandWhatsapp,
    title: 'WhatsApp Support',
    subtitle: 'Get personalised assistance on WhatsApp anytime',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

export default function TrustBar() {
  return (
    <section className="bg-warm py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12 border-t border-gold/15">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {signals.map(({ Icon, title, subtitle }) => (
            <motion.div
              key={title}
              variants={fadeUp}
              className="flex flex-col items-center text-center gap-3"
            >
              <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center bg-white">
                <Icon size={22} stroke={1.5} className="text-gold" />
              </div>
              <h3 className="font-body font-medium text-charcoal text-sm">{title}</h3>
              <p className="font-body font-light text-mist text-xs leading-relaxed">{subtitle}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
