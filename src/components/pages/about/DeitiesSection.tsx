"use client";

import Image from "next/image";
import { useTranslation } from "react-i18next";
import { useReveal } from "@/lib/hooks/useReveal";
import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import { useWebsiteImage } from "@/lib/hooks/useWebsiteImage";
import { Shimmer } from "@/components/common/Shimmer";

const deities = [
  {
    nameKey: "aboutPage.deity1Name",
    descKey: "aboutPage.deity1Desc",
    imageKey: "about_deity_vishnumaya",
    fallback: "/fallback.png",
  },
  {
    nameKey: "aboutPage.deity2Name",
    descKey: "aboutPage.deity2Desc",
    imageKey: "about_deity_bhadrakali",
    fallback: "/fallback.png",
  },
  {
    nameKey: "aboutPage.deity3Name",
    descKey: "aboutPage.deity3Desc",
    imageKey: "about_deity_yogishwara",
    fallback: "/fallback.png",
  },
  {
    nameKey: "aboutPage.deity4Name",
    descKey: "aboutPage.deity4Desc",
    imageKey: "about_deity_puliyambilli",
    fallback: "/fallback.png",
  },
  {
    nameKey: "aboutPage.deity5Name",
    descKey: "aboutPage.deity5Desc",
    imageKey: "about_deity_karimkutty",
    fallback: "/fallback.png",
  },
  {
    nameKey: "aboutPage.deity6Name",
    descKey: "aboutPage.deity6Desc",
    imageKey: "about_deity_naagam",
    fallback: "/fallback.png",
  },
  {
    nameKey: "aboutPage.deity7Name",
    descKey: "aboutPage.deity7Desc",
    imageKey: "about_deity_gulikan",
    fallback: "/fallback.png",
  },
  {
    nameKey: "aboutPage.deity8Name",
    descKey: "aboutPage.deity8Desc",
    imageKey: "about_deity_kaalabhairavan",
    fallback: "/fallback.png",
  },
];

function DeityCard({ deity, idx }: { deity: typeof deities[0]; idx: number }) {
  const { t } = useTranslation();
  const { url: image, isLoading } = useWebsiteImage(deity.imageKey, deity.fallback);
  const isReversed = idx % 2 !== 0;
  const name = t(deity.nameKey);

  return (
    <div className="reveal grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0 items-center">
      <div className={`lg:col-span-5 ${isReversed ? "lg:col-start-8 lg:order-2" : "lg:order-1"}`}>
        <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
          {isLoading ? (
            <Shimmer className="absolute inset-0" />
          ) : (
            <>
              <Image src={image} alt={name} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" unoptimized={image.startsWith("http")} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />
            </>
          )}
        </div>
      </div>
      <div className={`lg:col-span-6 ${isReversed ? "lg:col-start-1 lg:order-1" : "lg:col-start-7 lg:order-2"}`}>
        <div className="flex items-center gap-4 mb-5">
          <span className="font-heading text-xs text-[#4a0404]/30 font-medium tracking-wider">{String(idx + 1).padStart(2, "0")}</span>
          <div className="h-px flex-1 bg-gradient-to-r from-[#F5C300]/30 to-transparent" />
        </div>
        <h3 className="font-heading text-2xl sm:text-3xl font-bold text-gray-900 leading-tight tracking-wide">{name}</h3>
        <p className="mt-5 text-gray-600 leading-loose text-base font-light tracking-wide">{t(deity.descKey)}</p>
      </div>
    </div>
  );
}

export default function DeitiesSection() {
  const { t } = useTranslation();
  const ref = useReveal();

  return (
    <section id="deities" className="py-24 lg:py-32 bg-white relative overflow-hidden" ref={ref}>
      <style dangerouslySetInnerHTML={{ __html: `@keyframes deityGlow { 0%, 100% { opacity: 0.12; } 50% { opacity: 0.25; } } .deity-glow { animation: deityGlow 14s ease-in-out infinite; }` }} />
      <div className="absolute top-[5%] left-[-8%] w-[500px] h-[500px] bg-amber-50/40 rounded-full blur-[150px] pointer-events-none deity-glow" />
      <div className="absolute bottom-[10%] right-[-8%] w-[400px] h-[400px] bg-orange-50/30 rounded-full blur-[130px] pointer-events-none deity-glow" style={{ animationDelay: "-7s" }} />
      <Container className="relative z-10">
        <div className="reveal">
          <SectionTitle preTitle={t("aboutPage.deitiesPreTitle")} title={t("aboutPage.deitiesTitle")} subtitle={t("aboutPage.deitiesSubtitle")} />
        </div>
        <div className="mt-16 lg:mt-24 space-y-20 lg:space-y-28">
          {deities.map((deity, idx) => (
            <DeityCard key={deity.nameKey} deity={deity} idx={idx} />
          ))}
        </div>
      </Container>
    </section>
  );
}
