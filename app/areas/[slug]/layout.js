import { getAreaBySlug } from '@/lib/areas-data';

const siteUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.sienna-leilysalon.com';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const area = getAreaBySlug(slug);

  if (!area) {
    return {
      title: 'Service Area Not Found',
      alternates: { canonical: `${siteUrl}` },
    };
  }

  return {
    title: `Home Beauty Services in ${area.name} — Sienna Leily`,
    description: area.description,
    alternates: {
      canonical: `${siteUrl}/areas/${slug}`,
    },
    openGraph: {
      title: `Luxury Home Beauty Services in ${area.name}`,
      description: area.description,
      url: `${siteUrl}/areas/${slug}`,
    },
  };
}

export default function AreaLayout({ children }) {
  return children;
}
