'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const sectionVariants = {
  default: '',
  cream: 'bg-[#FAF7F2]',
  dark: 'bg-gradient-to-br from-[#1A1A2E] via-[#2D1B4E] to-[#1A1A2E]',
  gold: 'bg-gradient-to-br from-[#85456B]/10 via-[#FAF7F2] to-[#85456B]/5',
};

export default function SectionWrapper({
  children,
  variant = 'default',
  className = '',
  id,
  animate = true,
  delay = 0,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      id={id}
      className={`py-20 md:py-28 lg:py-32 ${sectionVariants[variant]} ${className}`}
    >
      {animate ? (
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={containerVariants}
          className="container-premium"
        >
          {children}
        </motion.div>
      ) : (
        <div className="container-premium">{children}</div>
      )}
    </section>
  );
}
