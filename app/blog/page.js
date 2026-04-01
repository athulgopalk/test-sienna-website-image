'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Clock, Calendar, Eye, Loader2 } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Chatbot from '@/components/layout/Chatbot';
import PremiumContactFab from '@/components/layout/PremiumContactFab';

const BACKEND_URL = '/api/backend';

// TODO: Remove this import and set USE_STATIC_BLOGS = false when backend API is ready
import { USE_STATIC_BLOGS, STATIC_BLOGS } from '@/lib/static-blog-content';

const fadeInUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } };
const staggerContainer = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const scaleIn = { hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } } };

const AnimatedSection = ({ children, className = '', delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} initial="hidden" animate={isInView ? "visible" : "hidden"} variants={fadeInUp} transition={{ delay }} className={className}>
      {children}
    </motion.div>
  );
};

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

function getImageUrl(path) {
  if (!path) return '';
  if (path.startsWith('http')) return path;
  // Use proxy route for backend images
  if (path.startsWith('/uploads/')) {
    return `/api${path}`;
  }
  return `/api/uploads${path.startsWith('/') ? '' : '/'}${path}`;
}

export default function BlogPage() {
  const [language, setLanguage] = useState('en');
  const [theme, setTheme] = useState('light');
  const [mounted, setMounted] = useState(false);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const isArabic = language === 'ar';

  useEffect(() => {
    const savedLang = localStorage.getItem('sl-language') || 'en';
    const savedTheme = localStorage.getItem('sl-theme') || 'light';
    setLanguage(savedLang);
    setTheme(savedTheme);
    document.documentElement.setAttribute('dir', savedLang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('data-theme', savedTheme);
    setMounted(true);
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    // TODO: Remove USE_STATIC_BLOGS check when backend API is ready
    if (USE_STATIC_BLOGS) {
      setBlogs(STATIC_BLOGS);
      setLoading(false);
      return;
    }
    try {
      const res = await fetch(`${BACKEND_URL}/api/blogs?limit=20`);
      if (res.ok) {
        const data = await res.json();
        setBlogs(data.data || []);
      }
    } catch (error) {
      // Blog fetch silently fails
    }
    setLoading(false);
  };

  if (!mounted) return (
    <div className="min-h-screen bg-[var(--color-bg-light)] flex items-center justify-center">
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }} className="w-16 h-16 border-2 border-[var(--color-secondary)] border-t-transparent rounded-full" />
    </div>
  );

  const featuredBlog = blogs[0];
  const otherBlogs = blogs.slice(1);

  return (
    <div className={`min-h-screen ${isArabic ? 'font-arabic' : ''}`}>
      <Header language={language} setLanguage={setLanguage} theme={theme} setTheme={setTheme} />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)] via-[#2D1B4E] to-[var(--color-primary)]" />
        
        <div className="container relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center max-w-3xl mx-auto">
            <span className="label-text mb-4 block">✦ {isArabic ? 'المدونة' : 'BLOG'} ✦</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display text-white mb-6">
              {isArabic ? 'نصائح وإلهام' : 'Tips & Inspiration'}
              <span className="block text-gradient italic mt-2">{isArabic ? 'عالم الجمال' : 'Beauty Insights'}</span>
            </h1>
            <p className="text-lg text-white/70">
              {isArabic 
                ? 'اكتشفي أحدث النصائح والاتجاهات في عالم الجمال والعناية بالذات'
                : 'Discover the latest tips and trends in the world of beauty and self-care'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="section section-cream">
        <div className="container">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-10 h-10 text-[var(--color-secondary)] animate-spin" />
            </div>
          ) : blogs.length > 0 ? (
            <>
              {/* Featured Post */}
              {featuredBlog && (
                <AnimatedSection className="mb-16">
                  <Link href={`/blog/${featuredBlog.slug}`} className="block glass-card-light rounded-2xl overflow-hidden group">
                    <div className="grid md:grid-cols-2 gap-0">
                      <div className="relative h-64 md:h-auto overflow-hidden">
                        <motion.img 
                          src={getImageUrl(featuredBlog.thumbnail)} 
                          alt={featuredBlog.title} 
                          className="w-full h-full object-cover" 
                          whileHover={{ scale: 1.05 }} 
                          transition={{ duration: 0.6 }} 
                        />
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 rounded-full bg-[var(--color-secondary)] text-white text-xs font-medium">
                            {isArabic ? 'مميز' : 'Featured'}
                          </span>
                        </div>
                      </div>
                      <div className="p-8 flex flex-col justify-center">
                        <div className="flex items-center gap-4 text-sm text-[var(--text-muted)] mb-4">
                          {featuredBlog.category && (
                            <span className="px-2 py-1 rounded bg-[var(--color-secondary)]/10">{featuredBlog.category}</span>
                          )}
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{featuredBlog.readTime || 5} min</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            <span>{featuredBlog.views || 0}</span>
                          </div>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-display mb-4 group-hover:text-[var(--color-secondary)] transition-colors">
                          {featuredBlog.title}
                        </h2>
                        <p className="text-[var(--text-secondary)] mb-6 line-clamp-3">
                          {featuredBlog.metaDescription}
                        </p>
                        <div className="flex items-center gap-2 text-[var(--color-secondary)] font-medium">
                          <span>{isArabic ? 'اقرأي المزيد' : 'Read More'}</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </AnimatedSection>
              )}

              {/* Other Posts */}
              {otherBlogs.length > 0 && (
                <motion.div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                  {otherBlogs.map((post) => (
                    <motion.div key={post._id} variants={scaleIn}>
                      <Link href={`/blog/${post.slug}`} className="block glass-card-light rounded-2xl overflow-hidden group h-full">
                        <div className="relative h-48 overflow-hidden">
                          <motion.img 
                            src={getImageUrl(post.thumbnail)} 
                            alt={post.title} 
                            className="w-full h-full object-cover" 
                            whileHover={{ scale: 1.1 }} 
                            transition={{ duration: 0.6 }} 
                          />
                          {post.category && (
                            <div className="absolute top-4 left-4">
                              <span className="px-2 py-1 rounded bg-white/90 text-xs font-medium">{post.category}</span>
                            </div>
                          )}
                        </div>
                        <div className="p-6">
                          <div className="flex items-center gap-4 text-xs text-[var(--text-muted)] mb-3">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              <span>{formatDate(post.publishedDate)}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              <span>{post.readTime || 5} min</span>
                            </div>
                          </div>
                          <h3 className="text-lg font-display mb-3 group-hover:text-[var(--color-secondary)] transition-colors line-clamp-2">
                            {post.title}
                          </h3>
                          <p className="text-sm text-[var(--text-secondary)] line-clamp-2 mb-4">
                            {post.metaDescription}
                          </p>
                          <div className="flex items-center gap-2 text-sm text-[var(--color-secondary)] font-medium">
                            <span>{isArabic ? 'اقرأي المزيد' : 'Read More'}</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </>
          ) : (
            <div className="text-center py-20">
              <p className="text-[var(--text-secondary)]">
                {isArabic ? 'لا توجد مقالات حالياً' : 'No blog posts available'}
              </p>
            </div>
          )}
        </div>
      </section>

      <PremiumContactFab />
      <Footer language={language} />

      <Chatbot language={language} />
    </div>
  );
}
