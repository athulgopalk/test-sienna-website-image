const siteUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.sienna-leilysalon.com';

export const metadata = {
  title: "Privacy Policy",
  description:
    "Read the Sienna Leily privacy policy. Learn how we collect, use, and protect your personal information when using our home beauty services.",
  alternates: {
    canonical: `${siteUrl}/privacy-policy`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyPolicyLayout({ children }) {
  return children;
}
