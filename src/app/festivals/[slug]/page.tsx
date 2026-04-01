"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import Container from "@/components/common/Container";
import { getFestivals } from "@/lib/api/endpoints";
import { toSlug } from "@/lib/utils/slug";
import LoadingSpinner from "@/components/admin/LoadingSpinner";

export default function FestivalDetailPage() {
  const params = useParams();
  const { t, i18n } = useTranslation();
  const slug = params.slug as string;

  // Fetch all festivals and find by slug
  const { data, isLoading } = useQuery({
    queryKey: ["festivals", "list", { limit: 200 }],
    queryFn: () => getFestivals({ limit: 200 }),
  });

  const festival = data?.data?.find((f) => toSlug(f.title.en) === slug) ?? null;

  if (isLoading) return <div className="min-h-screen pt-24"><LoadingSpinner className="py-32" /></div>;
  if (!festival) return <div className="min-h-screen pt-24 flex items-center justify-center"><p className="text-gray-400">{t("festivals.notFound")}</p></div>;

  const title = festival.title[i18n.language] || festival.title.en;
  const description = festival.description[i18n.language] || festival.description.en;
  const formatDate = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

  return (
    <>
      {festival.image && (
        <section className="relative h-[60vh] min-h-[400px]">
          <Image src={festival.image} alt={title} fill className="object-cover" priority unoptimized />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <Container>
              {festival.startDate && (
                <div className="inline-block bg-[#4a0404] text-white text-sm font-bold px-4 py-2 rounded-lg mb-4">
                  {formatDate(festival.startDate)}
                  {festival.endDate && ` — ${formatDate(festival.endDate)}`}
                </div>
              )}
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white drop-shadow-lg">{title}</h1>
            </Container>
          </div>
        </section>
      )}

      <section className="py-16 bg-white">
        <Container>
          <div className="max-w-3xl mx-auto">
            <Link href="/festivals" className="inline-flex items-center gap-2 text-sm text-[#4a0404] hover:underline mb-8">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
              {t("festivals.backToList")}
            </Link>

            {!festival.image && (
              <>
                {festival.startDate && (
                  <div className="inline-block bg-[#4a0404] text-white text-sm font-bold px-4 py-2 rounded-lg mb-4">
                    {formatDate(festival.startDate)}{festival.endDate && ` — ${formatDate(festival.endDate)}`}
                  </div>
                )}
                <h1 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-6">{title}</h1>
              </>
            )}

            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 leading-loose text-base whitespace-pre-line">{description}</p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
