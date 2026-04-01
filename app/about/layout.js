const siteUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.sienna-leilysalon.com';

export const metadata = {
  title: "About Us — Our Story & Team",
  description:
    "Learn about Sienna Leily, Dubai's trusted home beauty and spa service. Meet our certified team of beauty experts dedicated to bringing luxury treatments to your doorstep.",
  alternates: {
    canonical: `${siteUrl}/about`,
  },
  openGraph: {
    title: "About Sienna Leily — Our Story & Team",
    description:
      "Meet the team behind Dubai's most trusted home beauty service. Certified professionals, premium products, and a passion for pampering.",
    url: `${siteUrl}/about`,
  },
};

export default function AboutLayout({ children }) {
  return children;
}
