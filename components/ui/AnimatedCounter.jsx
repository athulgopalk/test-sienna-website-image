'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView, useSpring, useTransform } from 'framer-motion';

export default function AnimatedCounter({ 
  value, 
  suffix = '', 
  prefix = '',
  duration = 2,
  className = '' 
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [hasAnimated, setHasAnimated] = useState(false);
  
  // Parse the numeric value
  const numericValue = parseFloat(value.toString().replace(/[^0-9.]/g, ''));
  const hasDecimal = value.toString().includes('.');
  
  const spring = useSpring(0, {
    duration: duration * 1000,
    bounce: 0,
  });
  
  const display = useTransform(spring, (current) => {
    if (hasDecimal) {
      return `${prefix}${current.toFixed(1)}${suffix}`;
    }
    return `${prefix}${Math.floor(current)}${suffix}`;
  });

  useEffect(() => {
    if (isInView && !hasAnimated) {
      spring.set(numericValue);
      setHasAnimated(true);
    }
  }, [isInView, hasAnimated, numericValue, spring]);

  return (
    <motion.span ref={ref} className={className}>
      {display}
    </motion.span>
  );
}
