const siteUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.sienna-leilysalon.com';

export const metadata = {
  title: "Contact Us — Book Your Home Beauty Session",
  description:
    "Get in touch with Sienna Leily to book luxury home beauty and spa services in Dubai. Reach us via WhatsApp, phone, or our contact form.",
  alternates: {
    canonical: `${siteUrl}/contact`,
  },
  openGraph: {
    title: "Contact Sienna Leily — Book Your Appointment",
    description:
      "Ready to pamper yourself? Contact us to book premium home beauty treatments in Dubai. Available 7 days a week.",
    url: `${siteUrl}/contact`,
  },
};

export default function ContactLayout({ children }) {
  return children;
}
