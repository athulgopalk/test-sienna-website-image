"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, MessageCircle, Sparkles } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

// Parse message content: convert markdown links [text](url) and bare URLs into clickable elements
function renderMessageContent(text) {
  // Split by markdown links first, then handle bare URLs in remaining text
  const markdownLinkRegex = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;
  const urlRegex = /(https?:\/\/[^\s)]+)/g;

  const parts = [];
  let lastIndex = 0;
  let match;

  // First pass: extract markdown links
  while ((match = markdownLinkRegex.exec(text)) !== null) {
    // Add text before this match (may contain bare URLs)
    if (match.index > lastIndex) {
      parts.push({ type: "text", value: text.slice(lastIndex, match.index) });
    }
    parts.push({ type: "mdlink", label: match[1], url: match[2] });
    lastIndex = match.index + match[0].length;
  }
  // Add remaining text
  if (lastIndex < text.length) {
    parts.push({ type: "text", value: text.slice(lastIndex) });
  }

  // Second pass: convert bare URLs in text segments
  const final = [];
  parts.forEach((part, i) => {
    if (part.type !== "text") {
      final.push(
        <a key={`md-${i}`} href={part.url} target="_blank" rel="noopener noreferrer"
          className="text-[var(--color-primary)] dark:text-[#d4a0c0] underline underline-offset-2 break-all hover:opacity-80 transition-opacity">
          {part.label}
        </a>
      );
      return;
    }
    // Split text by bare URLs
    const segments = part.value.split(urlRegex);
    segments.forEach((seg, j) => {
      if (urlRegex.test(seg)) {
        urlRegex.lastIndex = 0; // reset regex state
        final.push(
          <a key={`url-${i}-${j}`} href={seg} target="_blank" rel="noopener noreferrer"
            className="text-[var(--color-primary)] dark:text-[#d4a0c0] underline underline-offset-2 break-all hover:opacity-80 transition-opacity">
            {seg}
          </a>
        );
      } else if (seg) {
        final.push(<span key={`txt-${i}-${j}`}>{seg}</span>);
      }
    });
  });

  return final;
}

const translations = {
  en: {
    title: "Leily",
    subtitle: "Beauty Concierge",
    online: "Online",
    welcome:
      "Hello, beautiful! ✨ I'm Leily, your personal beauty concierge. How may I pamper you today?",
    placeholder: "Ask me anything...",
    trigger: "Ask Leily",
    chips: [
      "View Services",
      "Book Now",
      "Pricing",
      "How It Works",
      "Contact Team",
    ],
  },
  ar: {
    title: "ليلى",
    subtitle: "مساعدة التجميل",
    online: "متصلة",
    welcome:
      "مرحباً جميلتي! ✨ أنا ليلى، مساعدتك الشخصية للتجميل. كيف يمكنني تدليلك اليوم؟",
    placeholder: "اسأليني أي شيء...",
    trigger: "اسألي ليلى",
    chips: ["عرض الخدمات", "احجزي الآن", "الأسعار", "كيف نعمل", "تواصلي"],
  },
};

export default function Chatbot({ language }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showChips, setShowChips] = useState(true);
  const chatEndRef = useRef(null);
  const t = translations[language] || translations.en;

  useEffect(() => {
    setMessages([{ id: "0", role: "assistant", content: t.welcome }]);
    setShowChips(true);
  }, [language]);

  // Lock body scroll on mobile when chatbot is open to prevent background scrolling
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [isOpen]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (content) => {
    if (!content.trim()) return;
    setShowChips(false);
    const userMsg = { id: Date.now().toString(), role: "user", content };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
          language,
        }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: data.message,
          bookingData: data.bookingData,
        },
      ]);
      if (data.triggerWhatsApp)
        window.open("https://wa.me/971502588047", "_blank");
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: "assistant",
          content:
            language === "ar"
              ? "عذراً، يرجى التواصل عبر واتساب!"
              : "Sorry, please reach us on WhatsApp!",
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleChip = (idx) => {
    const msgs = {
      en: [
        "What services do you offer?",
        "I want to book",
        "What are your prices?",
        "How does it work?",
        "Connect me with your team",
      ],
      ar: [
        "ما الخدمات المتاحة؟",
        "أريد الحجز",
        "ما الأسعار؟",
        "كيف يعمل؟",
        "وصلني بالفريق",
      ],
    };
    sendMessage(msgs[language]?.[idx] || msgs.en[idx]);
  };

  return (
    <>
      {!isOpen && (
      <motion.div
        className="chatbot-trigger relative group z-50"
        animate={{ y: [0, -6, 0] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {/* Ripple wave 1 - Hidden on Desktop */}
        <motion.div
          className="absolute inset-0 rounded-full border border-[#B8789E]/20 pointer-events-none md:hidden"
          animate={{ scale: [1, 2], opacity: [0.3, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut" }}
        />
        {/* Ripple wave 2 (delayed) - Hidden on Desktop */}
        <motion.div
          className="absolute inset-0 rounded-full border border-[#B8789E]/15 pointer-events-none md:hidden"
          animate={{ scale: [1, 2], opacity: [0.25, 0] }}
          transition={{
            duration: 2.8,
            repeat: Infinity,
            ease: "easeOut",
            delay: 0.9,
          }}
        />
        {/* Soft glow base - Hidden on Desktop */}
        <motion.div
          className="absolute inset-[-2px] rounded-full bg-[#B8789E]/10 blur-lg pointer-events-none md:hidden"
          animate={{ opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Enhanced Button */}
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
          aria-expanded={isOpen}
          className="relative flex items-center justify-center p-4 md:px-6 md:py-3.5 md:gap-3 rounded-full bg-gradient-to-r from-[#85456B] to-[#B8789E] backdrop-blur-xl border border-white/40 z-10"
          animate={{
            boxShadow: [
              "0px 4px 15px rgba(133,69,107,0.4)",
              "0px 4px 25px rgba(133,69,107,0.8)",
              "0px 4px 15px rgba(133,69,107,0.4)",
            ],
          }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Animated Sparkles */}
          <motion.div
            animate={{ rotate: [0, 15, -10, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Sparkles className="w-5 h-5 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.9)]" />
          </motion.div>
          <span className="hidden md:block font-accent text-sm tracking-wider font-semibold text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]">
            {t.trigger}
          </span>
        </motion.button>
      </motion.div>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="chat-window fixed inset-0 md:inset-auto md:bottom-24 md:right-6 w-full md:w-[380px] md:max-w-[calc(100vw-2rem)] h-full md:h-[600px] md:max-h-[80vh] flex flex-col rounded-none md:rounded-3xl overflow-hidden shadow-2xl backdrop-blur-2xl bg-white/70 dark:bg-black/50 border-0 md:border border-white/40 dark:border-white/10 dark:brightness-95 z-50"
            initial={{ opacity: 0, x: 60, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40, scale: 0.9 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            {/* Highly visible glass header */}
            <div className="relative flex items-center justify-between p-5 border-b border-gray-200/50 dark:border-white/10 bg-white/50 dark:bg-black/40 backdrop-blur-md">
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-gold)] opacity-[0.08] dark:opacity-20 pointer-events-none" />
              <div className="flex items-center gap-4 relative z-10">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center overflow-hidden
bg-black/25 backdrop-blur-xl border border-white/10 shadow-md"
                >
                  <img
                    src="/logo-sienna.png"
                    alt="Sienna Leily Beauty Assistant"
                    width={48}
                    height={48}
                    loading="lazy"
                    className="w-12 h-12 object-contain"
                  />
                </div>
                <div>
                  <div className="font-display text-xl font-semibold text-gray-900 dark:text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] dark:drop-shadow-[0_0_8px_rgba(0,0,0,0.6)]">
                    {t.title}
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-gray-700 dark:text-gray-200 drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] dark:drop-shadow-[0_0_8px_rgba(0,0,0,0.6)]">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                    {t.subtitle} • {t.online}
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close chatbot"
                className="p-2 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white relative z-10 bg-white/50 dark:bg-black/20"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain p-5 space-y-5 bg-transparent scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-white/10" style={{ WebkitOverflowScrolling: "touch" }}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div
                    className={`max-w-[85%] px-5 py-3.5 rounded-2xl shadow-sm overflow-hidden ${msg.role === "user" ? "bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-gold)] text-gray-900 font-medium rounded-br-sm" : "backdrop-blur-md bg-white/80 dark:bg-white/10 border border-gray-200/50 dark:border-white/5 text-gray-800 dark:text-gray-100 rounded-bl-sm"}`}
                  >
                    <p className="text-sm whitespace-pre-wrap break-words leading-relaxed overflow-hidden">
                      {msg.role === "assistant" ? renderMessageContent(msg.content) : msg.content}
                    </p>
                    {msg.bookingData && (
                      <a
                        href={`https://wa.me/971502588047?text=${encodeURIComponent(`Booking: ${JSON.stringify(msg.bookingData)}`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 flex items-center justify-center gap-2 bg-[#25D366] text-white rounded-xl py-2.5 px-4 text-sm font-medium hover:bg-[#20ba59] transition-colors shadow-md"
                      >
                        <FaWhatsapp className="w-4 h-4" />{" "}
                        {language === "ar"
                          ? "تأكيد عبر واتساب"
                          : "Confirm via WhatsApp"}
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}

              {showChips && messages.length === 1 && (
                <motion.div
                  className="flex flex-wrap gap-2 pt-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  {t.chips.map((chip, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleChip(idx)}
                      className="px-4 py-2 rounded-full backdrop-blur-md bg-white/60 dark:bg-white/10 border border-gray-200/50 dark:border-white/10 text-gray-900 dark:text-white text-xs font-medium hover:bg-[var(--color-primary)] hover:text-white dark:hover:bg-[var(--color-primary)] transition-all shadow-sm"
                    >
                      {chip}
                    </button>
                  ))}
                </motion.div>
              )}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex gap-1.5 px-5 py-4 backdrop-blur-md bg-white/80 dark:bg-white/10 border border-gray-200/50 dark:border-white/5 rounded-2xl rounded-bl-sm w-fit shadow-sm"
                >
                  <motion.span
                    animate={{ y: [0, -4, 0] }}
                    transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
                    className="w-1.5 h-1.5 bg-gray-400 dark:bg-gray-500 rounded-full"
                  />
                  <motion.span
                    animate={{ y: [0, -4, 0] }}
                    transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
                    className="w-1.5 h-1.5 bg-gray-400 dark:bg-gray-500 rounded-full"
                  />
                  <motion.span
                    animate={{ y: [0, -4, 0] }}
                    transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
                    className="w-1.5 h-1.5 bg-gray-400 dark:bg-gray-500 rounded-full"
                  />
                </motion.div>
              )}
              <div ref={chatEndRef} />
            </div>

            <div className="p-4 border-t border-gray-200/50 dark:border-white/10 bg-white/50 dark:bg-black/40 backdrop-blur-lg">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage(input);
                }}
                className="flex gap-3 relative items-center"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t.placeholder}
                  aria-label="Chat message"
                  className="flex-1 px-5 py-3 rounded-full bg-white/70 dark:bg-white/5 border border-gray-200/80 dark:border-white/10 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-all placeholder-gray-500 dark:placeholder-gray-400 shadow-inner"
                />
                <motion.button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  aria-label="Send chat message"
                  className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-gold)] flex items-center justify-center disabled:opacity-50 shadow-lg"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                >
                  <Send className="w-4 h-4 sm:w-5 sm:h-5 ml-0.5 text-gray-900 dark:text-white drop-shadow-[0_0_8px_rgba(255,255,255,1)] dark:drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" />
                </motion.button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
