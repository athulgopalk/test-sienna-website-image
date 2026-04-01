'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle } from 'lucide-react';
import { FaWhatsapp, FaInstagram, FaFacebook, FaTelegram, FaEnvelope, FaFacebookMessenger, FaWeixin, FaLine, FaPhone } from 'react-icons/fa';

const channels = [
  {
    id: "whatsapp",
    Icon: FaWhatsapp,
    color: "#25D366",
    url: "https://wa.me/971502588047",
    label: "WhatsApp",
    labelAr: "واتساب",
  },
  {
    id: "call",
    Icon: FaPhone,
    color: "#8B5CF6",
    url: "tel:+971502588047",
    label: "Call Us",
    labelAr: "اتصلي بنا",
  },
  {
    id: "instagram",
    Icon: FaInstagram,
    color: "#E1306C",
    url: "https://www.instagram.com/sienna_leily_homeservice_salon?igsh=MTRkczYwbnI5M2k1NQ==",
    label: "Instagram",
    labelAr: "انستغرام",
  },
  {
    id: "messenger",
    Icon: FaFacebookMessenger,
    color: "#0084FF",
    url: "https://m.me/siennaleily",
    label: "Messenger",
    labelAr: "ماسنجر",
  },
  {
    id: "telegram",
    Icon: FaTelegram,
    color: "#2CA5E0",
    url: "https://t.me/siennaleily",
    label: "Telegram",
    labelAr: "تيليغرام",
  },
  {
    id: "wechat",
    Icon: FaWeixin,
    color: "#07C160",
    url: "#",
    label: "WeChat",
    labelAr: "ويتشات",
  },
  {
    id: "line",
    Icon: FaLine,
    color: "#00B900",
    url: "https://line.me/ti/p/~@siennaleily",
    label: "LINE",
    labelAr: "لاين",
  },
  {
    id: "email",
    Icon: FaEnvelope,
    color: "#9B6B4A",
    url: "mailto:info@sienna-leilysalon.com",
    label: "Email",
    labelAr: "البريد",
  },
];

export default function ContactHub({ language }) {
  const [isOpen, setIsOpen] = useState(false);
  const isArabic = language === 'ar';

  return (
    <div className="contact-hub">
      <AnimatePresence>
        {isOpen && channels.map((channel, idx) => (
          <motion.a
            key={channel.id}
            href={channel.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-4 py-3 rounded-full glass shadow-lg cursor-pointer"
            initial={{ opacity: 0, x: isArabic ? 30 : -30, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: isArabic ? 30 : -30, scale: 0.8 }}
            transition={{ delay: idx * 0.04, type: 'spring', damping: 20 }}
            whileHover={{ scale: 1.05, backgroundColor: channel.color, color: '#fff' }}
            style={{ '--channel-color': channel.color }}
          >
            <channel.Icon className="w-5 h-5" />
            <span className="text-sm font-medium whitespace-nowrap">{isArabic ? channel.labelAr : channel.label}</span>
          </motion.a>
        ))}
      </AnimatePresence>
      
      <motion.button
        className="w-16 h-16 rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white shadow-xl flex items-center justify-center"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={isOpen ? {} : { boxShadow: ['0 0 0 0 rgba(37,211,102,0.4)', '0 0 0 20px rgba(37,211,102,0)', '0 0 0 0 rgba(37,211,102,0.4)'] }}
        transition={{ duration: 2, repeat: isOpen ? 0 : Infinity }}
      >
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
          {isOpen ? <X className="w-7 h-7" /> : <MessageCircle className="w-7 h-7" />}
        </motion.div>
      </motion.button>
    </div>
  );
}
