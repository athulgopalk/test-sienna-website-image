export const socialLinks = [
  {
    id: "whatsapp",
    name: "WhatsApp",
    icon: "FaWhatsapp",
    url: "https://wa.me/971502588047",
    color: "#25D366",
  },
  {
    id: "instagram",
    name: "Instagram",
    icon: "FaInstagram",
    url: "https://www.instagram.com/sienna_leily_homeservice_salon?igsh=MTRkczYwbnI5M2k1NQ==",
    color: "#E1306C",
  },
  {
    id: "facebook",
    name: "Facebook",
    icon: "FaFacebook",
    url: "https://www.facebook.com/share/19LZpWjzK5/",
    color: "#1877F2",
  },
  {
    id: "messenger",
    name: "Messenger",
    icon: "FaFacebookMessenger",
    url: `https://m.me/${process.env.NEXT_PUBLIC_FB_PAGE_ID || "siennaleily"}`,
    color: "#0084FF",
  },
  {
    id: "telegram",
    name: "Telegram",
    icon: "FaTelegram",
    url: process.env.NEXT_PUBLIC_TELEGRAM_URL || "https://t.me/siennaleily",
    color: "#2CA5E0",
  },
  {
    id: "wechat",
    name: "WeChat",
    icon: "FaWeixin",
    url: "https://web.wechat.com/",
    wechatId: process.env.NEXT_PUBLIC_WECHAT_ID || "SiennaLeily",
    color: "#07C160",
  },
  {
    id: "line",
    name: "LINE",
    icon: "FaLine",
    url: `https://line.me/ti/p/~${process.env.NEXT_PUBLIC_LINE_ID || "@siennaleily"}`,
    color: "#00B900",
  },
  {
    id: "email",
    name: "Email",
    icon: "FaEnvelope",
    url: "mailto:info@sienna-leilysalon.com",
    color: "#C9966A",
  },
];

export default socialLinks;
