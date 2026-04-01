const siteUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.sienna-leilysalon.com';

export const metadata = {
  title: "Gallery — Our Work & Transformations",
  description:
    "Browse our gallery of luxury beauty treatments, stunning transformations, and professional results. See why clients across Dubai trust Sienna Leily.",
  alternates: {
    canonical: `${siteUrl}/gallery`,
  },
  openGraph: {
    title: "Gallery — Beauty Transformations by Sienna Leily",
    description:
      "Explore our portfolio of facials, nail art, hair styling, massage therapy, and bridal makeup transformations.",
    url: `${siteUrl}/gallery`,
  },
};

export default function GalleryLayout({ children }) {
  return children;
}
