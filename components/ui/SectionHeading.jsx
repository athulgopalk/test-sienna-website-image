'use client';

import { motion } from 'framer-motion';

export default function SectionHeading({
  label,
  title,
  subtitle,
  align = 'center',
  light = false,
  className = '',
}) {
  const alignClasses = {
    center: 'text-center mx-auto',
    left: 'text-left',
    right: 'text-right ml-auto',
  };

  return (
    <motion.div
      className={`max-w-3xl mb-12 md:mb-16 ${alignClasses[align]} ${className}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {label && (
        <span className={`inline-block text-xs md:text-sm font-accent tracking-[0.25em] uppercase mb-4 ${light ? 'text-[#85456B]' : 'text-[#85456B]'}`}>
          ✦ {label} ✦
        </span>
      )}
      {title && (
        <h2 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display leading-tight mb-4 ${light ? 'text-white' : 'text-[#1A1A2E]'}`}>
          {title}
        </h2>
      )}
      {subtitle && (
        <p className={`text-base md:text-lg leading-relaxed ${light ? 'text-white/70' : 'text-[#4A4A5A]'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
