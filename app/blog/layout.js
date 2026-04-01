const siteUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.sienna-leilysalon.com';

export const metadata = {
  title: "Blog — Beauty Tips, Trends & Wellness Guides",
  description:
    "Read expert beauty tips, skincare guides, bridal beauty trends, and wellness advice from the Sienna Leily team. Stay inspired with the latest in home spa and beauty.",
  alternates: {
    canonical: `${siteUrl}/blog`,
  },
  openGraph: {
    title: "Sienna Leily Blog — Beauty Tips & Wellness Guides",
    description:
      "Expert beauty advice, skincare tips, bridal guides, and wellness insights from Dubai's premier home beauty service.",
    url: `${siteUrl}/blog`,
  },
};

export default function BlogLayout({ children }) {
  return children;
}
