"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Mail, Send, X } from "lucide-react";
import {
  FaWhatsapp,
  FaInstagram,
  FaFacebookMessenger,
  FaTelegramPlane,
  FaWeixin,
  FaLine,
} from "react-icons/fa";

const DEFAULT_MESSAGE =
  "Hello! Welcome to Sienna Leily. How can we assist you today? Feel free to ask about our services, pricing, or book an appointment.";

const WHATSAPP_NUMBER = "971502588047";

const socialLinks = [
  {
    name: "WhatsApp",
    icon: FaWhatsapp,
    href: null, // handled specially
    isWhatsApp: true,
  },
  {
    name: "Instagram",
    icon: FaInstagram,
    href: "https://www.instagram.com/sienna_leily_homeservice_salon?igsh=MTRkczYwbnI5M2k1NQ==",
  },
  {
    name: "Messenger",
    icon: FaFacebookMessenger,
    href: "https://m.me/sienna-leily",
  },
  {
    name: "Telegram",
    icon: FaTelegramPlane,
    href: "https://t.me/sienna-leily",
  },
  {
    name: "WeChat",
    icon: FaWeixin,
    href: "https://web.wechat.com/",
  },
  {
    name: "LINE",
    icon: FaLine,
    href: "https://line.me/ti/p/~@siennaleily",
  },
  {
    name: "Email",
    icon: Mail,
    href: "mailto:info@sienna-leilysalon.com?subject=Inquiry%20from%20Website",
  },
];

function WhatsAppMiniChat({ onClose }) {
  const [message, setMessage] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSend = () => {
    const fullMessage = `${message.trim()}`;
    const encoded = encodeURIComponent(fullMessage || "Hi Sienna Leily! I'd like to enquire about your services and offers");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, "_blank");
    setMessage("");
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.95 }}
      transition={{ type: "spring", damping: 25, stiffness: 300 }}
      className="fixed bottom-[130px] left-5 md:left-6 w-[320px] max-w-[calc(100vw-2.5rem)] rounded-2xl overflow-hidden shadow-2xl z-[1000] border border-white/10"
    >
      {/* Header */}
      <div className="bg-[#075E54] px-4 py-3 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
          <img
            src="/logo-sienna.png"
            alt="Sienna Leily - Contact Us for Home Beauty Services"
            width={40}
            height={40}
            className="w-10 h-10 rounded-full object-contain"
          />
        </div>
        <div className="flex-1">
          <div className="text-white font-semibold text-sm">Sienna Leily</div>
          <div className="text-white/70 text-xs flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#25D366] inline-block" />
            Online
          </div>
        </div>
        <button
          onClick={onClose}
          aria-label="Close chat"
          className="p-1.5 rounded-full hover:bg-white/10 transition-colors text-white/80 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Chat Body */}
      <div className="bg-[#ECE5DD] p-4 min-h-[120px]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c8c0b8' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}>
        {/* Default message bubble */}
        <div className="bg-white rounded-lg rounded-tl-none px-3 py-2 shadow-sm max-w-[85%]">
          <p className="text-[13px] text-gray-800 leading-relaxed">{DEFAULT_MESSAGE}</p>
          <div className="text-[10px] text-gray-400 text-right mt-1">now</div>
        </div>
      </div>

      {/* Input Area */}
      <div className="bg-[#F0F0F0] px-3 py-2 flex items-center gap-2">
        <input
          ref={inputRef}
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder="Type a message..."
          aria-label="Type a message to Sienna Leily"
          className="flex-1 px-4 py-2 rounded-full bg-white text-sm text-gray-800 border-none outline-none placeholder-gray-400"
        />
        <button
          onClick={handleSend}
          aria-label="Send message"
          className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center text-white shrink-0 hover:bg-[#20ba59] transition-colors shadow-md"
        >
          <Send className="w-4 h-4 ml-0.5" />
        </button>
      </div>
    </motion.div>
  );
}

export default function PremiumContactFab() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showWhatsAppChat, setShowWhatsAppChat] = useState(false);

  const handleItemClick = (item, e) => {
    if (item.isWhatsApp) {
      e.preventDefault();
      setShowWhatsAppChat(true);
      setIsExpanded(false);
    }
  };

  return (
    <div className="fixed bottom-[50px] left-5 z-[999] flex flex-col items-start gap-3 md:left-6">
      <AnimatePresence>
        {showWhatsAppChat && (
          <WhatsAppMiniChat onClose={() => setShowWhatsAppChat(false)} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isExpanded &&
          socialLinks.map((item, idx) => (
            <motion.a
              key={item.name}
              href={item.href || "#"}
              target={item.isWhatsApp ? undefined : "_blank"}
              rel={item.isWhatsApp ? undefined : "noopener noreferrer"}
              onClick={(e) => handleItemClick(item, e)}
              aria-label={item.name}
              initial={{ opacity: 0, y: 16, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.9 }}
              transition={{
                type: "spring",
                stiffness: 320,
                damping: 24,
                delay: 0.04 * (socialLinks.length - 1 - idx),
              }}
              className="group relative"
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.96 }}
            >
              <div
                className="w-11 h-11 md:w-12 md:h-12 rounded-full flex items-center justify-center shadow-lg shadow-[#85456B]/25 backdrop-blur-lg bg-gradient-to-br from-[#85456B] to-[#B8789E] border border-white/20 text-white transition-all duration-300 hover:shadow-xl hover:shadow-[#85456B]/40"
              >
                <item.icon className="w-5 h-5 md:w-6 md:h-6 drop-shadow" />
              </div>

              {/* Tooltip */}
              <span className="absolute left-16 top-1/2 -translate-y-1/2 bg-[#1A1A2E]/90 text-white text-xs font-medium px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap border border-[#85456B]/20 backdrop-blur-sm shadow-lg">
                {item.name}
              </span>
            </motion.a>
          ))}
      </AnimatePresence>

      {/* Main Button */}
      <motion.button
        onClick={() => {
          setIsExpanded(!isExpanded);
          if (showWhatsAppChat) setShowWhatsAppChat(false);
        }}
        aria-label={isExpanded ? "Close contact options" : "Open contact options"}
        aria-expanded={isExpanded}
        className="relative w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center shadow-lg shadow-[#85456B]/30 backdrop-blur-xl bg-gradient-to-r from-[#85456B] to-[#B8789E] border border-white/30 text-white overflow-hidden transition-all duration-300"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        animate={
          isExpanded
            ? { rotate: 135, boxShadow: "0px 4px 25px rgba(133,69,107,0.6)" }
            : {
                rotate: 0,
                boxShadow: [
                  "0px 4px 15px rgba(133,69,107,0.3)",
                  "0px 4px 25px rgba(133,69,107,0.6)",
                  "0px 4px 15px rgba(133,69,107,0.3)",
                ],
              }
        }
        transition={
          isExpanded
            ? { type: "spring", stiffness: 280, damping: 18 }
            : { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
        }
      >
        {/* Subtle animated glow */}
        <motion.div
          className="absolute inset-0 rounded-full bg-gradient-to-br from-white/15 via-transparent to-white/5"
          animate={{
            scale: [1, 1.25, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        <MessageCircle className="w-7 h-7 md:w-8 md:h-8 drop-shadow-lg" />
      </motion.button>
    </div>
  );
}
