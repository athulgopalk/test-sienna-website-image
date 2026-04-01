'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Home, Search, ArrowLeft } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--color-bg-light)] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-md"
      >
        <motion.div
          className="text-9xl font-display text-gradient mb-6"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          404
        </motion.div>
        
        <h1 className="text-2xl md:text-3xl font-display mb-4">
          Page Not Found
        </h1>
        
        <p className="text-[var(--text-secondary)] mb-8">
          Oops! The page you're looking for doesn't exist or has been moved. 
          Let's get you back to our luxury beauty services.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="btn btn-primary">
            <Home className="w-4 h-4" />
            <span>Back Home</span>
          </Link>
          
          <Link href="/services" className="btn btn-secondary">
            <Search className="w-4 h-4" />
            <span>View Services</span>
          </Link>
        </div>
        
        <div className="mt-8 pt-8 border-t border-[var(--color-secondary)]/10">
          <p className="text-sm text-[var(--text-muted)] mb-4">Need help? Contact us directly</p>
          <a href="https://wa.me/971502588047" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
            <FaWhatsapp className="w-5 h-5" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </motion.div>
    </div>
  );
}
