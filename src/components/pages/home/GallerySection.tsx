"use client";

import Image from "next/image";
import { useTranslation } from "react-i18next";
import { useReveal } from "@/lib/hooks/useReveal";
import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import Button from "@/components/common/Button";
import { useGalleryImages } from "@/lib/query/hooks";
import { Shimmer } from "@/components/common/Shimmer";

const aspects = ["aspect-[3/4]", "aspect-[4/5]", "aspect-[3/4]", "aspect-square", "aspect-[4/5]", "aspect-[3/4]"];

export default function GallerySection() {
  const { t } = useTranslation();
  const ref = useReveal();
  const { data: galleryData, isLoading } = useGalleryImages({ showOnHomePage: true });
  const images = galleryData?.data?.slice(0, 6) ?? [];

  return (
    <section className="py-20 sm:py-24 bg-white relative overflow-hidden" ref={ref}>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-50/40 rounded-full blur-[150px] pointer-events-none" />

      <Container className="relative z-10">
        <div className="reveal"><SectionTitle preTitle={t("gallery.preTitle")} title={t("gallery.title")} subtitle={t("gallery.subtitle")} /></div>

        <div className="reveal mt-12 masonry-grid">
          {isLoading
            ? Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className={`relative ${aspects[idx]} rounded-sm overflow-hidden`}>
                  <Shimmer className="absolute inset-0" />
                </div>
              ))
            : images.map((img, idx) => (
                <div key={img.id} className={`relative ${aspects[idx % aspects.length]} rounded-sm overflow-hidden group`}>
                  <Image src={img.imageUrl} alt={img.category?.name || "Gallery"} fill className="object-cover transition-transform duration-[2000ms] group-hover:scale-105" sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 33vw" unoptimized />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-700" />
                </div>
              ))}
        </div>

        <div className="reveal mt-12 text-center">
          <Button href="/gallery" variant="secondary">{t("gallery.cta")}</Button>
        </div>
      </Container>
    </section>
  );
}
