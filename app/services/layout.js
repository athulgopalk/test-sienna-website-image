const siteUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.sienna-leilysalon.com';

export const metadata = {
  title: "Services — Luxury Home Beauty & Spa Treatments",
  description:
    "Explore our full range of home beauty services in Dubai: facials, massage, nails, hair, makeup, brows & lashes, and waxing. Book premium treatments at your doorstep.",
  alternates: {
    canonical: `${siteUrl}/services`,
  },
  openGraph: {
    title: "Our Services — Facial, Massage, Nails, Hair & More",
    description:
      "Discover luxury home beauty treatments delivered to your door in Dubai. Facials, massage therapy, nail art, hair styling, bridal makeup and more.",
    url: `${siteUrl}/services`,
  },
};

export default function ServicesLayout({ children }) {
  return children;
}
