'use client';

import { motion } from 'framer-motion';
import { Sun, Moon, ChevronUp } from 'lucide-react';

export default function ThemeControls({ theme, setTheme }) {
  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('sl-theme', next);
  };

  return (
    <div className="controls-panel hidden md:flex">
      <motion.button
        onClick={toggleTheme}
        className="control-btn"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        title={theme === 'light' ? 'Dark Mode' : 'Light Mode'}
      >
        {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
      </motion.button>
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="control-btn"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        title="Back to Top"
      >
        <ChevronUp className="w-5 h-5" />
      </motion.button>
    </div>
  );
}
