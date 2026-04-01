"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Testimonials({ language }) {
  const isArabic = language === "ar";
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1); 
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("sl-theme") || "light";
    setTheme(savedTheme);

    // Listen for theme changes
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === "data-theme") {
          setTheme(
            document.documentElement.getAttribute("data-theme") || "light",
          );
        }
      });
    });
    observer.observe(document.documentElement, { attributes: true });
    return () => observer.disconnect();
  }, []);

  const reviews = isArabic
    ? [
        {
          name: "مريم الكعبي",
          location: "البرشاء",
          text: "حجزت تدليك بعد أسبوع طويل ومتعب، والمعالجة كانت ممتازة. أخيراً لقيت خدمة منزلية أقدر أعتمد عليها.",
          rating: 5,
          service: "تدليك الأحجار الساخنة",
        },
        {
          name: "بريانكا ناير",
          location: "جي إل تي",
          text: "جربت مكياج العروس قبل الزفاف وطلع بالضبط مثل ما طلبت. ما احتجت أروح أي صالون.",
          rating: 5,
          service: "مكياج عروس",
        },
        {
          name: "هناء المنصوري",
          location: "ديرة",
          text: "عملت مانيكير جل وهم يوا البيت. الشغل نظيف واللون ثبت معاي أكثر من أسبوعين.",
          rating: 5,
          service: "مانيكير جل",
        },
        {
          name: "ريتشل تومسون",
          location: "دبي مارينا",
          text: "جربت الفيشل عندهم مرتين لحد الحين، وبشرتي فعلاً تحسّنت. أسعارهم معقولة مقارنة بالصالونات.",
          rating: 5,
          service: "فيشل مكافحة الشيخوخة",
        },
        {
          name: "نورة الفلاسي",
          location: "الكرامة",
          text: "سوّيت كيراتين للشعر بالبيت وكانت النتيجة حلوة. شعري صار أنعم وأسهل بالتسريح.",
          rating: 5,
          service: "كيراتين الشعر",
        },
        {
          name: "ماريا سانتوس",
          location: "بر دبي",
          text: "الخدمة المنزلية وفّرت عليّ وقت كثير. علاج الجسم كان مريح وحسّيت بفرق واضح.",
          rating: 5,
          service: "علاج الجسم",
        },
      ]
    : [
        {
          name: "Mariam Al Kaabi",
          location: "Al Barsha",
          text: "Booked a massage after a long week and the therapist was great. Finally found a home service I can actually rely on.",
          rating: 5,
          service: "Hot Stone Massage",
        },
        {
          name: "Priyanka Nair",
          location: "JLT",
          text: "Tried the bridal makeup trial and it came out exactly how I wanted. Didn't need to visit any salon.",
          rating: 5,
          service: "Bridal Makeup",
        },
        {
          name: "Hanaa Al Mansouri",
          location: "Deira",
          text: "Got a gel manicure done at home. Clean work and the colour lasted me over two weeks.",
          rating: 5,
          service: "Gel Manicure",
        },
        {
          name: "Rachel Thompson",
          location: "Dubai Marina",
          text: "Had the facial twice so far and my skin has genuinely improved. Pricing is fair compared to salons here.",
          rating: 5,
          service: "Anti-Aging Facial",
        },
        {
          name: "Noura Al Falasi",
          location: "Karama",
          text: "Got keratin done at home and the result was really good. My hair is smoother and much easier to manage now.",
          rating: 5,
          service: "Hair Keratin Treatment",
        },
        {
          name: "Maria Santos",
          location: "Bur Dubai",
          text: "The home service saved me so much time. The body treatment was relaxing and I could feel the difference after.",
          rating: 5,
          service: "Body Treatment",
        },
      ];

  const t = {
    label: isArabic ? "موثوقة من المئات" : "TRUSTED BY HUNDREDS",
    title: isArabic ? "قصص حقيقية، نتائج مذهلة" : "Real Stories, Real Results",
  };

  const nextSlide = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  }, [reviews.length]);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  }, [reviews.length]);

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  const handleDotClick = (idx) => {
    setDirection(idx > activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };


  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0,
      scale: 0.95,
      filter: "blur(4px)",
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 50 : -50,
      opacity: 0,
      scale: 0.95,
      filter: "blur(4px)",
    }),
  };

  return (
    <section
      className={`py-10 pb-3 pt-14 md:py-20 overflow-hidden transition-colors duration-500 ${theme === "dark" ? "bg-[#151525]" : "bg-white"}`}
      dir={isArabic ? "rtl" : "ltr"}
    >
      <div className="container-premium px-4 mx-auto">
        <SectionHeading label={t.label} title={t.title} align="center" />

        {/* Main Testimonial Slider */}
        <div className="max-w-4xl mx-auto mb-16 relative">
          <div className="relative px-4 sm:px-12">
            {/* Navigation Arrows */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              style={{ transformOrigin: "center center" }}
              onClick={prevSlide}
              className={`absolute left-0 sm:-left-4 md:-left-8 top-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-colors duration-300 shadow-lg z-20 backdrop-blur-sm -mt-5 sm:-mt-6 ${
                theme === "dark"
                  ? "bg-[#2A2A45]/90 text-[#F5F0E8] hover:bg-[#00677A] hover:text-white border border-white/5"
                  : "bg-white/90 text-[#1A1A2E] hover:bg-[#00677A] hover:text-white border border-black/5"
              }`}
            >
              <ChevronLeft
                className={`w-5 h-5 ${isArabic ? "rotate-180" : ""}`}
              />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              style={{ transformOrigin: "center center" }}
              onClick={nextSlide}
              className={`absolute right-0 sm:-right-4 md:-right-8 top-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-colors duration-300 shadow-lg z-20 backdrop-blur-sm -mt-5 sm:-mt-6 ${
                theme === "dark"
                  ? "bg-[#2A2A45]/90 text-[#F5F0E8] hover:bg-[#00677A] hover:text-white border border-white/5"
                  : "bg-white/90 text-[#1A1A2E] hover:bg-[#00677A] hover:text-white border border-black/5"
              }`}
            >
              <ChevronRight
                className={`w-5 h-5 ${isArabic ? "rotate-180" : ""}`}
              />
            </motion.button>

            {/* Slider Content */}
            <div className="relative overflow-visible">
              <AnimatePresence mode="popLayout" custom={direction}>
                <motion.div
                  key={activeIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.4 },
                    scale: { duration: 0.4 },
                    filter: { duration: 0.3 },
                  }}
                  className={`rounded-3xl p-8 md:p-14 text-center relative shadow-xl ${
                    theme === "dark"
                      ? "bg-gradient-to-br from-[#22223A] to-[#1A1A2E] border border-white/5 shadow-black/20"
                      : "bg-gradient-to-br from-[#FAF7F2] to-white border border-[#85456B]/10 shadow-[#85456B]/5"
                  }`}
                >
                  {/* Quote Icon */}
                  <div
                    className={`absolute top-6 ${isArabic ? "right-6" : "left-6"} w-12 h-12 rounded-full bg-[#85456B]/10 flex items-center justify-center`}
                  >
                    <Quote
                      className={`w-5 h-5 text-[#85456B] ${isArabic ? "rotate-180" : ""}`}
                    />
                  </div>

                  {/* Stars */}
                  <div className="flex justify-center gap-1.5 mb-8 mt-4">
                    {[...Array(reviews[activeIndex].rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1, type: "spring" }}
                      >
                        <Star className="w-5 h-5 sm:w-6 sm:h-6 fill-[#85456B] text-[#85456B]" />
                      </motion.div>
                    ))}
                  </div>

                  {/* Quote */}
                  <p
                    className={`text-xl sm:text-2xl lg:text-3xl mb-10 leading-relaxed font-display italic ${
                      theme === "dark" ? "text-[#F5F0E8]" : "text-[#1A1A2E]"
                    }`}
                  >
                    "{reviews[activeIndex].text}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center justify-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#85456B] to-[#6E3858] flex items-center justify-center text-white text-xl font-semibold shadow-md ring-4 ring-[#85456B]/10">
                      {reviews[activeIndex].name.charAt(0)}
                    </div>
                    <div className="text-start">
                      <div
                        className={`font-semibold text-lg ${theme === "dark" ? "text-[#F5F0E8]" : "text-[#1A1A2E]"}`}
                      >
                        {reviews[activeIndex].name}
                      </div>
                      <div
                        className={`text-sm ${theme === "dark" ? "text-[#8A8AA0]" : "text-[#6B6B80]"}`}
                      >
                        {reviews[activeIndex].location}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Dots */}
            <div className="flex justify-center gap-3 mt-10">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => handleDotClick(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-500 ease-out ${
                    idx === activeIndex
                      ? "w-10 bg-[#85456B]"
                      : "w-2.5 bg-[#85456B]/30 hover:bg-[#85456B]/60"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Small Review Cards - hidden on mobile, visible from sm breakpoint */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-7xl mx-auto">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className={`group rounded-2xl p-6 border transition-all duration-300 cursor-pointer ${
                idx === activeIndex
                  ? `border-[#85456B] shadow-xl shadow-[#85456B]/10 ${theme === "dark" ? "bg-[#2A2A45]" : "bg-white"}`
                  : `border-[#85456B]/10 hover:border-[#85456B]/40 hover:shadow-lg ${theme === "dark" ? "bg-[#22223A]" : "bg-[#FAF7F2]"}`
              }`}
              onClick={() => handleDotClick(idx)}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 transition-colors duration-300 ${
                      idx === activeIndex
                        ? "fill-[#85456B] text-[#85456B]"
                        : "fill-[#85456B]/50 text-[#85456B]/50 group-hover:fill-[#85456B] group-hover:text-[#85456B]"
                    }`}
                  />
                ))}
              </div>
              <p
                className={`text-sm mb-5 line-clamp-3 leading-relaxed transition-colors duration-300 ${
                  theme === "dark"
                    ? idx === activeIndex
                      ? "text-[#E0E0E0]"
                      : "text-[#8A8AA0]"
                    : idx === activeIndex
                      ? "text-[#333344]"
                      : "text-[#6B6B80]"
                }`}
              >
                "{review.text}"
              </p>
              <div
                className={`flex items-center gap-3 pt-4 border-t transition-colors duration-300 ${
                  theme === "dark"
                    ? "border-[#85456B]/15"
                    : "border-[#85456B]/10"
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-semibold transition-all duration-300 ${
                    idx === activeIndex
                      ? "bg-gradient-to-br from-[#85456B] to-[#6E3858] shadow-md"
                      : "bg-[#85456B]/40 group-hover:bg-[#85456B]"
                  }`}
                >
                  {review.name.charAt(0)}
                </div>
                <div className="text-start">
                  <div
                    className={`font-medium text-sm transition-colors duration-300 ${
                      theme === "dark" ? "text-[#F5F0E8]" : "text-[#1A1A2E]"
                    }`}
                  >
                    {review.name}
                  </div>
                  <div
                    className={`text-xs transition-colors duration-300 ${
                      theme === "dark" ? "text-[#8A8AA0]" : "text-[#9A9AB0]"
                    }`}
                  >
                    {review.location}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
