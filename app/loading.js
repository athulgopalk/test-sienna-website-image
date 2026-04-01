'use client';

import { motion } from 'framer-motion';

export default function Loading() {
  return (
    <div className="min-h-screen bg-[var(--color-bg-light)] flex items-center justify-center">
      <motion.div
        className="flex flex-col items-center gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {/* Spinner */}
        <motion.div
          className="w-16 h-16 rounded-full border-2 border-[var(--color-secondary)] border-t-transparent"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Brand */}
        <motion.div
          className="text-center"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="font-display text-2xl block text-gradient">Sienna Leily</span>
          <span className="text-xs tracking-[0.25em] text-[var(--text-muted)] uppercase">Loading...</span>
        </motion.div>
      </motion.div>
    </div>
  );
}
