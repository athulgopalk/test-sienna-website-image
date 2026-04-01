'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion, useInView } from 'framer-motion';
import { ArrowLeft, Clock, Calendar, User, Tag, ChevronRight, Eye, Loader2 } from 'lucide-react';
import { FaWhatsapp, FaTwitter, FaFacebook, FaLinkedin } from 'react-icons/fa';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Chatbot from '@/components/layout/Chatbot';

import PremiumContactFab from '@/components/layout/PremiumContactFab';
import { USE_STATIC_BLOGS, getStaticBlog, getRelatedStaticBlogs } from '@/lib/static-blog-content';

const BACKEND_URL = '/api/backend';

const fadeInUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } };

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
    month: 'long',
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

export default function BlogPostPage() {
  const params = useParams();
  const slug = params?.slug;
  const [language, setLanguage] = useState('en');
  const [theme, setTheme] = useState('light');
  const [mounted, setMounted] = useState(false);
  const [blog, setBlog] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFoundState, setNotFoundState] = useState(false);
  const isArabic = language === 'ar';
  const waNumber = '971502588047';

  useEffect(() => {
    const savedLang = localStorage.getItem('sl-language') || 'en';
    const savedTheme = localStorage.getItem('sl-theme') || 'light';
    setLanguage(savedLang);
    setTheme(savedTheme);
    document.documentElement.setAttribute('dir', savedLang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('data-theme', savedTheme);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (slug) {
      fetchBlog();
    }
  }, [slug]);

  const fetchBlog = async () => {
    // TODO: Remove USE_STATIC_BLOGS check when backend API is ready
    if (USE_STATIC_BLOGS) {
      const staticBlog = getStaticBlog(slug);
      if (staticBlog) {
        setBlog(staticBlog);
        setRelatedPosts(getRelatedStaticBlogs(slug));
        document.title = `${staticBlog.title} | Sienna Leily`;
      } else {
        setNotFoundState(true);
      }
      setLoading(false);
      return;
    }

    try {
      // Fetch the blog post
      const res = await fetch(`${BACKEND_URL}/api/blogs/${slug}`);
      if (res.ok) {
        const data = await res.json();
        setBlog(data);

        // Update page title
        document.title = `${data.metaTitle || data.title} | Sienna Leily`;
      } else {
        setNotFoundState(true);
      }

      // Fetch related posts
      const relatedRes = await fetch(`${BACKEND_URL}/api/blogs?limit=4`);
      if (relatedRes.ok) {
        const relatedData = await relatedRes.json();
        const filtered = (relatedData.data || []).filter(b => b.slug !== slug).slice(0, 3);
        setRelatedPosts(filtered);
      }
    } catch (error) {
      // Blog fetch silently fails
      setNotFoundState(true);
    }
    setLoading(false);
  };

  if (notFoundState) {
    return (
      <div className="min-h-screen bg-[var(--color-bg-light)] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-display mb-4">Blog post not found</h2>
          <Link href="/blog" className="text-[var(--color-secondary)]">Back to Blog</Link>
        </div>
      </div>
    );
  }

  if (!mounted || loading) return (
    <div className="min-h-screen bg-[var(--color-bg-light)] flex items-center justify-center">
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }} className="w-16 h-16 border-2 border-[var(--color-secondary)] border-t-transparent rounded-full" />
    </div>
  );

  if (!blog) {
    return (
      <div className="min-h-screen bg-[var(--color-bg-light)] flex items-center justify-center">
        <div className="text-center">
          <p className="text-[var(--text-secondary)]">Blog post not found</p>
          <Link href="/blog" className="text-[var(--color-secondary)] mt-4 inline-block">Back to Blog</Link>
        </div>
      </div>
    );
  }

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  return (
    <div className={`min-h-screen ${isArabic ? 'font-arabic' : ''}`}>
      <Header language={language} setLanguage={setLanguage} theme={theme} setTheme={setTheme} />

      {/* Hero Section */}
      <section className="relative min-h-[525px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img src={getImageUrl(blog.thumbnail)} alt={blog.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#1A1A2E]/80" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A2E]/90 via-[#1A1A2E]/70 to-[#1A1A2E]/95" />
        </div>

        <div className="container relative z-10 pt-32 pb-12">
          {/* Breadcrumb */}
          <motion.nav initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-sm text-white/60 mb-8">
            <Link href="/" className="hover:text-white transition-colors">{isArabic ? 'الرئيسية' : 'Home'}</Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/blog" className="hover:text-white transition-colors">{isArabic ? 'المدونة' : 'Blog'}</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white truncate max-w-[200px]">{blog.title}</span>
          </motion.nav>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl">
            <div className="flex items-center gap-4 mb-6 flex-wrap">
              {blog.category && (
                <span className="px-3 py-1 rounded-full bg-[var(--color-secondary)] text-white text-sm">{blog.category}</span>
              )}
              <div className="flex items-center gap-1 text-white/60 text-sm">
                <Clock className="w-4 h-4" />
                <span>{blog.readTime || 5} min read</span>
              </div>
              <div className="flex items-center gap-1 text-white/60 text-sm">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(blog.publishedDate)}</span>
              </div>
              <div className="flex items-center gap-1 text-white/60 text-sm">
                <Eye className="w-4 h-4" />
                <span>{blog.views || 0} views</span>
              </div>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display text-white mb-4 leading-tight line-clamp-3">
              {(isArabic && blog.titleAr) ? blog.titleAr : blog.title}
            </h1>
            <p className="text-base text-white/70 line-clamp-2">
              {(isArabic && blog.metaDescriptionAr) ? blog.metaDescriptionAr : blog.metaDescription}
            </p>
            {blog.authorName && (
              <div className="flex items-center gap-3 mt-5 mb-6 md:mb-10">
                <div className="w-10 h-10 rounded-full bg-[var(--color-secondary)] flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-white font-medium">{blog.authorName}</p>
                  {blog.authorDesignation && (
                    <p className="text-white/60 text-sm">{blog.authorDesignation}</p>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section className="section section-cream">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <AnimatedSection>
                <article className="glass-card-light rounded-2xl p-8 sm:p-12">
                  <div
                    className="prose prose-lg max-w-none"
                    dangerouslySetInnerHTML={{ __html: (isArabic && blog.contentAr) ? blog.contentAr : blog.content }}
                    style={{
                      '--tw-prose-headings': 'var(--text-primary)',
                      '--tw-prose-body': 'var(--text-secondary)',
                      '--tw-prose-links': 'var(--color-secondary)',
                    }}
                  />
                  
                  {/* Tags */}
                  {blog.keywords && (
                    <div className="mt-10 pt-6 border-t border-[var(--color-secondary)]/10">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Tag className="w-4 h-4 text-[var(--color-secondary)]" />
                        {blog.keywords.split(',').map((tag, idx) => (
                          <span key={idx} className="px-3 py-1 rounded-full bg-[var(--color-secondary)]/10 text-sm">{tag.trim()}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Share */}
                  <div className="mt-6 pt-6 border-t border-[var(--color-secondary)]/10">
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-medium">{isArabic ? 'شاركي:' : 'Share:'}</span>
                      <div className="flex gap-2">
                        <a 
                          href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(blog.title)}&url=${encodeURIComponent(shareUrl)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-full bg-[var(--color-secondary)]/10 flex items-center justify-center text-[var(--color-secondary)] hover:bg-[var(--color-secondary)] hover:text-white transition-all"
                        >
                          <FaTwitter className="w-4 h-4" />
                        </a>
                        <a 
                          href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-full bg-[var(--color-secondary)]/10 flex items-center justify-center text-[var(--color-secondary)] hover:bg-[var(--color-secondary)] hover:text-white transition-all"
                        >
                          <FaFacebook className="w-4 h-4" />
                        </a>
                        <a 
                          href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(blog.title)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-full bg-[var(--color-secondary)]/10 flex items-center justify-center text-[var(--color-secondary)] hover:bg-[var(--color-secondary)] hover:text-white transition-all"
                        >
                          <FaLinkedin className="w-4 h-4" />
                        </a>
                        <a 
                          href={`https://wa.me/?text=${encodeURIComponent(blog.title + ' ' + shareUrl)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-full bg-[var(--color-secondary)]/10 flex items-center justify-center text-[var(--color-secondary)] hover:bg-[var(--color-secondary)] hover:text-white transition-all"
                        >
                          <FaWhatsapp className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              </AnimatedSection>
            </div>
            
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <AnimatedSection delay={0.2}>
                <div className="glass-card-gold rounded-2xl p-6 mb-6">
                  <h3 className="text-lg font-display mb-4">{isArabic ? 'احجزي علاجك' : 'Book Your Treatment'}</h3>
                  <p className="text-sm text-[var(--text-secondary)] mb-4">
                    {isArabic 
                      ? 'تواصلي معنا عبر واتساب لحجز موعدك'
                      : 'Contact us via WhatsApp to book your appointment'}
                  </p>
                  <motion.a href={`https://wa.me/${waNumber}`} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp w-full" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <FaWhatsapp className="w-5 h-5" />
                    <span>{isArabic ? 'احجزي الآن' : 'Book Now'}</span>
                  </motion.a>
                </div>
                
                {relatedPosts.length > 0 && (
                  <div className="glass-card-light rounded-2xl p-6">
                    <h3 className="text-lg font-display mb-4">{isArabic ? 'مقالات أخرى' : 'Related Posts'}</h3>
                    <div className="space-y-4">
                      {relatedPosts.map(relatedPost => (
                        <Link key={relatedPost._id} href={`/blog/${relatedPost.slug}`} className="flex gap-3 group">
                          <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                            <img src={getImageUrl(relatedPost.thumbnail)} alt={(isArabic && relatedPost.titleAr) ? relatedPost.titleAr : relatedPost.title} className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <h4 className="text-sm font-medium line-clamp-2 group-hover:text-[var(--color-secondary)] transition-colors">
                              {(isArabic && relatedPost.titleAr) ? relatedPost.titleAr : relatedPost.title}
                            </h4>
                            <span className="text-xs text-[var(--text-muted)]">{relatedPost.readTime || 5} min</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Back to Blog */}
      <section className="py-12">
        <div className="container text-center">
          <Link href="/blog" className="btn btn-secondary">
            <ArrowLeft className="w-4 h-4" />
            <span>{isArabic ? 'العودة للمدونة' : 'Back to Blog'}</span>
          </Link>
        </div>
      </section>

      <PremiumContactFab />
      <Footer language={language} />

      <Chatbot language={language} />
    </div>
  );
}
