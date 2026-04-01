"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { useReveal } from "@/lib/hooks/useReveal";
import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import { useWebsiteImage } from "@/lib/hooks/useWebsiteImage";
import { useGalleryImages, useGalleryCategories } from "@/lib/query/hooks";
import { Shimmer } from "@/components/common/Shimmer";

export default function GalleryPage() {
  const { t } = useTranslation();
  const ref = useReveal();
  const { url: heroImage } = useWebsiteImage("gallery_hero", "/Hero-Banner.jpg");
  const [activeCategory, setActiveCategory] = useState<string>("");
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [filterStuck, setFilterStuck] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);

  // Fetch all images (unfiltered) to extract categories, and filtered images for display
  const { data: allImagesData } = useGalleryImages();
  const { data: imagesData, isLoading: imagesLoading } = useGalleryImages(
    activeCategory ? { category: activeCategory } : undefined
  );
  const { data: apiCategories = [] } = useGalleryCategories();
  const images = imagesData?.data ?? [];

  // Use API categories if available, otherwise extract unique categories from images
  const categories = apiCategories.length > 0
    ? apiCategories
    : (allImagesData?.data ?? []).reduce<{ id: string; name: string }[]>((acc, img) => {
        if (img.category && !acc.some((c) => c.id === img.category.id)) {
          acc.push({ id: img.category.id, name: img.category.name });
        }
        return acc;
      }, []);

  // Detect when the filter bar hits the header
  useEffect(() => {
    const el = filterRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setFilterStuck(!entry.isIntersecting),
      { threshold: 1, rootMargin: "-81px 0px 0px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/Hero-Banner.jpg" alt="" fill className="object-cover blur-md scale-105" priority />
          {!heroImage && <div className="absolute inset-0 shimmer-hero" />}
          {heroImage && (
            <Image src={heroImage} alt="Gallery" fill className="object-cover" priority quality={90} unoptimized={heroImage.startsWith("http")} />
          )}
        </div>
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
        <Container className="relative z-10 py-32 sm:py-40">
          <div className="max-w-3xl mx-auto text-center">
            <p className="animate-fade-in-up text-xs font-medium tracking-[0.25em] uppercase text-[#F5C300] mb-5">{t("gallery.preTitle")}</p>
            <h1 className="animate-fade-in-up-delay-1 font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] drop-shadow-md">{t("gallery.title")}</h1>
          </div>
        </Container>
      </section>

      {/* Gallery */}
      <section className="py-16 sm:py-20 bg-white" ref={ref}>
        <Container>
          {/* Section Title */}
          <div className="reveal mb-10">
            <SectionTitle preTitle={t("gallery.preTitle")} title={t("gallery.title")} subtitle={t("gallery.subtitle")} />
          </div>

          {/* Sentinel – sits right before the sticky bar in normal flow */}
          <div ref={filterRef} className="h-0" />

          {/* Category Filter – sticky below header when scrolled */}
          {categories.length > 0 && (
            <div
              className={`sticky top-[72px] sm:top-20 z-40 -mx-6 px-6 transition-all duration-500 ${
                filterStuck
                  ? "bg-white/95 backdrop-blur-md shadow-[0_4px_20px_-6px_rgba(0,0,0,0.08)] border-b border-gray-100 py-3"
                  : "bg-transparent py-0"
              }`}
            >
              <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap">
                <button
                  onClick={() => setActiveCategory("")}
                  className={`px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-sm font-medium tracking-wide transition-all duration-500 cursor-pointer ${
                    activeCategory === ""
                      ? "bg-[#4a0404] text-white shadow-lg shadow-[#4a0404]/20"
                      : "bg-[#faf5eb] text-gray-600 hover:bg-[#4a0404]/5 hover:text-[#4a0404] border border-[#e8e3db]"
                  }`}
                >
                  All
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-sm font-medium tracking-wide transition-all duration-500 cursor-pointer ${
                      activeCategory === cat.id
                        ? "bg-[#4a0404] text-white shadow-lg shadow-[#4a0404]/20"
                        : "bg-[#faf5eb] text-gray-600 hover:bg-[#4a0404]/5 hover:text-[#4a0404] border border-[#e8e3db]"
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Image Grid */}
          <div className="mt-10">
            {imagesLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div key={idx} className="relative aspect-square rounded-xl overflow-hidden">
                    <Shimmer className="absolute inset-0" />
                  </div>
                ))}
              </div>
            ) : images.length === 0 ? (
              <p className="text-center text-gray-400 py-16">{t("gallery.noImages")}</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {images.map((img) => (
                  <div
                    key={img.id}
                    className="reveal relative aspect-square rounded-xl overflow-hidden cursor-pointer group"
                    onClick={() => setLightboxImage(img.imageUrl)}
                  >
                    <Image
                      src={img.imageUrl}
                      alt={img.category?.name || "Gallery image"}
                      fill
                      className="object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      unoptimized
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-700" />
                    {img.category && (
                      <div className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        {img.category.name}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* Lightbox */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setLightboxImage(null)}>
          <button className="absolute top-4 right-4 text-white/80 hover:text-white" onClick={() => setLightboxImage(null)}>
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
          <div className="relative max-w-4xl max-h-[85vh] w-full h-full">
            <Image src={lightboxImage} alt="Gallery" fill className="object-contain" unoptimized />
          </div>
        </div>
      )}
    </>
  );
}
