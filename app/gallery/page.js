'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Sparkles, Loader2 } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Chatbot from '@/components/layout/Chatbot';
import PremiumContactFab from '@/components/layout/PremiumContactFab';

const fadeInUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } };

const BACKEND_URL = '/api/backend';

// ========== TEMPORARY STATIC GALLERY ==========
// TODO: Remove this block and set USE_STATIC_GALLERY = false when backend API is ready
const USE_STATIC_GALLERY = true;

const STATIC_IMAGES = [
  {
    _id: 'static-g1',
    imageUrl: '/images/salon-interior.jpg',
    altText: 'Luxury facial treatment at home in Dubai - Sienna Leily',
    category: { name: 'Facial', slug: 'facial' },
  },
  {
    _id: 'static-g2',
    imageUrl: '/images/nail-art.jpg',
    altText: 'Professional nail art and gel manicure service at home',
    category: { name: 'Nails', slug: 'nails' },
  },
  {
    _id: 'static-g3',
    imageUrl: '/images/hair-styling.jpg',
    altText: 'Professional hair styling and blowout session at home in Dubai',
    category: { name: 'Hair', slug: 'hair' },
  },
  {
    _id: 'static-g4',
    imageUrl: '/images/spa-massage.jpg',
    altText: 'Relaxing spa massage therapy at home - Sienna Leily Dubai',
    category: { name: 'Massage', slug: 'massage' },
  },
  {
    _id: 'static-g5',
    imageUrl: '/images/bridal-beauty.jpg',
    altText: 'Bridal makeup transformation - Home bridal beauty service Dubai',
    category: { name: 'Makeup', slug: 'makeup' },
  },
  {
    _id: 'static-g6',
    imageUrl: '/images/skincare-treatment.jpg',
    altText: 'Skincare glow treatment and facial at home in Dubai',
    category: { name: 'Facial', slug: 'facial' },
  },
];

const STATIC_CATEGORIES = [
  { slug: 'facial', name: 'Facial' },
  { slug: 'nails', name: 'Nails' },
  { slug: 'hair', name: 'Hair' },
  { slug: 'massage', name: 'Massage' },
  { slug: 'makeup', name: 'Makeup' },
];
// ========== END TEMPORARY STATIC GALLERY ==========

export default function GalleryPage() {
  const [language, setLanguage] = useState('en');
  const [theme, setTheme] = useState('light');
  const [mounted, setMounted] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);
  const [images, setImages] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const isArabic = language === 'ar';

  // Category translations
  const categoryTranslations = {
    'all': { en: 'All', ar: 'الكل' },
    'facial': { en: 'Facial', ar: 'الوجه' },
    'nails': { en: 'Nails', ar: 'الأظافر' },
    'hair': { en: 'Hair', ar: 'الشعر' },
    'massage': { en: 'Massage', ar: 'التدليك' },
    'makeup': { en: 'Makeup', ar: 'المكياج' },
  };

  useEffect(() => {
    const savedLang = localStorage.getItem('sl-language') || 'en';
    const savedTheme = localStorage.getItem('sl-theme') || 'light';
    setLanguage(savedLang);
    setTheme(savedTheme);
    document.documentElement.setAttribute('dir', savedLang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('data-theme', savedTheme);
    setMounted(true);
    fetchCategories();
  }, []);

  useEffect(() => {
    if (mounted) {
      fetchImages();
    }
  }, [activeCategory, page, mounted]);

  const fetchCategories = async () => {
    // TODO: Remove USE_STATIC_GALLERY check when backend API is ready
    if (USE_STATIC_GALLERY) {
      setCategories(STATIC_CATEGORIES);
      return;
    }
    try {
      const res = await fetch(`${BACKEND_URL}/api/categories?type=gallery`);
      if (res.ok) {
        const data = await res.json();
        setCategories(data.data || []);
      }
    } catch (error) {
      // Category fetch silently fails
    }
  };

  const fetchImages = async () => {
    setLoading(true);
    // TODO: Remove USE_STATIC_GALLERY check when backend API is ready
    if (USE_STATIC_GALLERY) {
      const filtered = activeCategory === 'all'
        ? STATIC_IMAGES
        : STATIC_IMAGES.filter(img => img.category?.slug === activeCategory);
      setImages(filtered);
      setTotalPages(1);
      setLoading(false);
      return;
    }
    try {
      const categoryParam = activeCategory !== 'all' ? `&category=${activeCategory}` : '';
      const res = await fetch(`${BACKEND_URL}/api/gallery?page=${page}&limit=12${categoryParam}`);
      if (res.ok) {
        const data = await res.json();
        setImages(data.data || []);
        setTotalPages(data.totalPages || 1);
      }
    } catch (error) {
      // Gallery fetch silently fails
    }
    setLoading(false);
  };

  const handleCategoryChange = (catSlug) => {
    setActiveCategory(catSlug);
    setPage(1);
  };

  const getImageUrl = (path) => {
    if (!path) return '';
    if (path.startsWith('http')) return path;
    // Use proxy route for backend images
    if (path.startsWith('/uploads/')) {
      return `/api${path}`;
    }
    return `/api/uploads${path.startsWith('/') ? '' : '/'}${path}`;
  };

  const handlePrevImage = () => {
    const currentIndex = images.findIndex(img => img._id === selectedImage._id);
    const prevIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
    setSelectedImage(images[prevIndex]);
  };

  const handleNextImage = () => {
    const currentIndex = images.findIndex(img => img._id === selectedImage._id);
    const nextIndex = currentIndex === images.length - 1 ? 0 : currentIndex + 1;
    setSelectedImage(images[nextIndex]);
  };

  if (!mounted) return (
    <div className="min-h-screen bg-[var(--color-bg-light)] flex items-center justify-center">
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }} className="w-16 h-16 border-2 border-[var(--color-secondary)] border-t-transparent rounded-full" />
    </div>
  );

  // Build category list with "All" at the start
  const allCategories = [
    { slug: 'all', name: 'All' },
    ...categories
  ];

  return (
    <div className={`min-h-screen ${isArabic ? 'font-arabic' : ''}`}>
      <Header language={language} setLanguage={setLanguage} theme={theme} setTheme={setTheme} />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)] via-[#2D1B4E] to-[var(--color-primary)]" />
        
        <div className="container relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center max-w-3xl mx-auto">
            <span className="label-text mb-4 block">✦ {isArabic ? 'معرض الصور' : 'GALLERY'} ✦</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display text-white mb-6">
              {isArabic ? 'أعمالنا' : 'Our Work'}
              <span className="block text-gradient italic mt-2">{isArabic ? 'إلهامك الجمالي' : 'Your Beauty Inspiration'}</span>
            </h1>
            <p className="text-lg text-white/70">
              {isArabic 
                ? 'استكشفي مجموعتنا من العلاجات الفاخرة والتحولات المذهلة'
                : 'Explore our collection of luxury treatments and stunning transformations'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="sticky top-20 z-40 py-4 glass-nav">
        <div className="container">
          <div className="flex items-center justify-center gap-2 flex-wrap">
            {allCategories.map(cat => {
              const translation = categoryTranslations[cat.slug] || { en: cat.name, ar: cat.name };
              return (
                <button 
                  key={cat.slug} 
                  onClick={() => handleCategoryChange(cat.slug)} 
                  className={`px-4 py-2 rounded-full text-sm font-accent tracking-wider transition-all ${
                    activeCategory === cat.slug 
                      ? 'bg-[var(--color-secondary)] text-white' 
                      : 'bg-white/5 text-[var(--text-secondary)] hover:bg-white/10'
                  }`}
                >
                  {isArabic ? translation.ar : translation.en}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section section-cream">
        <div className="container">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-10 h-10 text-[var(--color-secondary)] animate-spin" />
            </div>
          ) : images.length > 0 ? (
            <>
              <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                <AnimatePresence>
                  {images.map((image, idx) => (
                    <motion.div 
                      key={image._id} 
                      layout 
                      initial={{ opacity: 0, scale: 0.9 }} 
                      animate={{ opacity: 1, scale: 1 }} 
                      exit={{ opacity: 0, scale: 0.9 }} 
                      transition={{ duration: 0.4, delay: idx * 0.05 }} 
                      className="group cursor-pointer" 
                      onClick={() => setSelectedImage(image)}
                    >
                      <div className="relative aspect-square rounded-2xl overflow-hidden">
                        <img 
                          src={getImageUrl(image.imageUrl)} 
                          alt={image.altText || 'Gallery image'} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <h3 className="text-white font-medium text-sm">{image.altText || image.category?.name}</h3>
                          {image.category && (
                            <span className="text-white/70 text-xs">{image.category.name}</span>
                          )}
                        </div>
                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                            <Sparkles className="w-4 h-4 text-white" />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-4 mt-12">
                  <button
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="px-6 py-3 rounded-full bg-[var(--color-secondary)]/10 text-[var(--color-secondary)] font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[var(--color-secondary)]/20 transition-colors"
                  >
                    {isArabic ? 'السابق' : 'Previous'}
                  </button>
                  <span className="text-[var(--text-secondary)]">
                    {page} / {totalPages}
                  </span>
                  <button
                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="px-6 py-3 rounded-full bg-[var(--color-secondary)]/10 text-[var(--color-secondary)] font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[var(--color-secondary)]/20 transition-colors"
                  >
                    {isArabic ? 'التالي' : 'Next'}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-20">
              <p className="text-[var(--text-secondary)]">
                {isArabic ? 'لا توجد صور حالياً' : 'No images available'}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4" 
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors" 
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-6 h-6" />
            </button>
            
            <button 
              className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors" 
              onClick={(e) => { e.stopPropagation(); handlePrevImage(); }}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <button 
              className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors" 
              onClick={(e) => { e.stopPropagation(); handleNextImage(); }}
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.9, opacity: 0 }} 
              className="max-w-4xl max-h-[80vh]" 
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={getImageUrl(selectedImage.imageUrl)} 
                alt={selectedImage.altText || 'Gallery image'} 
                className="w-full h-full object-contain rounded-lg" 
              />
              <div className="text-center mt-4">
                <h3 className="text-white text-xl font-display">{selectedImage.altText}</h3>
                {selectedImage.category && (
                  <p className="text-white/60 text-sm mt-1">{selectedImage.category.name}</p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <PremiumContactFab />
      <Footer language={language} />

      <Chatbot language={language} />
    </div>
  );
}
