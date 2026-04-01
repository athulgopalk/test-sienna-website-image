const WA_NUMBER =  '971502588047';

export const WA_TEMPLATES = {
  // Generic floating button
  default: (phone = WA_NUMBER) =>
    `https://wa.me/${phone}?text=${encodeURIComponent("Hi Sienna Leily! 👋 I'd like to learn more about your home beauty services ✨")}`,
  
  // Arabic default
  defaultAr: (phone = WA_NUMBER) =>
    `https://wa.me/${phone}?text=${encodeURIComponent("مرحباً سيينا ليلي! 👋 أود معرفة المزيد عن خدمات التجميل المنزلية ✨")}`,
  
  // Service-specific booking
  service: (serviceName, phone = WA_NUMBER) =>
    `https://wa.me/${phone}?text=${encodeURIComponent(
      `Hi Sienna Leily! 👋\n\nI'm interested in booking:\n✨ *${serviceName}*\n\nCould you please share availability and pricing? Thank you!`
    )}`,
  
  // Service-specific booking (Arabic)
  serviceAr: (serviceName, phone = WA_NUMBER) =>
    `https://wa.me/${phone}?text=${encodeURIComponent(
      `مرحباً سيينا ليلي! 👋\n\nأود حجز:\n✨ *${serviceName}*\n\nهل يمكنكم مشاركة التوفر والأسعار؟ شكراً!`
    )}`,
  
  // From completed booking form
  bookingForm: (data, phone = WA_NUMBER) =>
    `https://wa.me/${phone}?text=${encodeURIComponent(
      `Hi Sienna Leily! 👋✨\n\n📋 *Booking Request*\n\n👤 Name: ${data.name}\n💆 Service: ${data.service}\n📅 Date: ${data.date}\n⏰ Time: ${data.timeSlot}\n📍 Location: ${data.location}\n📞 Phone: ${data.phone || 'Not provided'}\n\n${data.message ? `💬 Note: ${data.message}\n\n` : ''}Please confirm availability. Thank you!`
    )}`,
  
  // Bridal/package inquiry
  bridal: (phone = WA_NUMBER) =>
    `https://wa.me/${phone}?text=${encodeURIComponent(
      `Hi Sienna Leily! 👰✨\n\nI'm interested in *Bridal Beauty Services*.\n\nCould you share your bridal packages and availability?`
    )}`,
  
  // Corporate/group
  corporate: (phone = WA_NUMBER) =>
    `https://wa.me/${phone}?text=${encodeURIComponent(
      `Hi Sienna Leily! 🏢✨\n\nI'm inquiring about *Group / Corporate Beauty Services*.\n\nWe have approximately ___ people and would love to discuss packages.`
    )}`,
};

export const generateWhatsAppLink = (service, name, isArabic = false) => {
  const phone = WA_NUMBER;
  const message = isArabic 
    ? `مرحباً سيينا ليلي! 👋 أود حجز خدمة *${service}*. اسمي ${name}. يرجى تأكيد التوفر.`
    : `Hi Sienna Leily! 👋 I'd like to book a *${service}* service. My name is ${name}. Please confirm availability.`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
};

export default WA_TEMPLATES;
