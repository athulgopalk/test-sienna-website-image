const siteUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.sienna-leilysalon.com';

export const metadata = {
  title: "Terms & Conditions",
  description:
    "Review the terms and conditions for using Sienna Leily home beauty and spa services in Dubai and across the UAE.",
  alternates: {
    canonical: `${siteUrl}/terms`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsLayout({ children }) {
  return children;
}
