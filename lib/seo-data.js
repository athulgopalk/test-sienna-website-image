export const siteConfig = {
  name: "Sienna Leily",
  description:
    "Dubai's premier home beauty and spa service. Luxury treatments delivered to your doorstep.",
  url: "https://www.sienna-leilysalon.com",
  ogImage: "/og-image.jpg",
  phone: "+971502588047",
  email: "info@sienna-leilysalon.com",
  whatsapp: "971502588047",
  address: {
    streetAddress: "Al Nahda 2 Building - Unit No. 406, Bait - Al Nahda Second",
    city: "Dubai",
    region: "Dubai",
    country: "AE",
    postalCode: "",
  },
  social: {
    instagram:
      "https://www.instagram.com/sienna_leily_homeservice_salon?igsh=MTRkczYwbnI5M2k1NQ==",
    facebook: "https://www.facebook.com/share/19LZpWjzK5/",
    tiktok: "https://tiktok.com/@siennaleily",
  },
  businessHours: "Mo-Su 08:00-22:00",
  priceRange: "AED 50 - AED 800",
};

export const generateLocalBusinessSchema = () => {
  return {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    '@id': `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    alternateName: 'Sienna Leily Spa & Beauty',
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address.streetAddress,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.region,
      addressCountry: siteConfig.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 25.2048,
      longitude: 55.2708,
    },
    areaServed: [
      { '@type': 'City', name: 'Dubai' },
      { '@type': 'City', name: 'Sharjah' },
      { '@type': 'City', name: 'Manila' },
      { '@type': 'City', name: 'Bangkok' },
    ],
    serviceType: 'Mobile Beauty Salon',
    priceRange: siteConfig.priceRange,
    openingHours: siteConfig.businessHours,
    sameAs: Object.values(siteConfig.social),
    image: `${siteConfig.url}/og-image.jpg`,
    logo: `${siteConfig.url}/logo.png`,
  };
};

export const generateServiceSchema = (service, category) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    provider: {
      '@type': 'BeautySalon',
      name: siteConfig.name,
      url: siteConfig.url,
    },
    serviceType: category.name,
    areaServed: {
      '@type': 'City',
      name: 'Dubai',
    },
    offers: {
      '@type': 'Offer',
      price: service.price.replace('AED ', ''),
      priceCurrency: 'AED',
      availability: 'https://schema.org/InStock',
    },
  };
};

export const generateFAQSchema = (faqs) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
};

export const generateArticleSchema = (post) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    author: {
      '@type': 'Organization',
      name: siteConfig.name,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      logo: {
        '@type': 'ImageObject',
        url: `${siteConfig.url}/logo.png`,
      },
    },
    datePublished: post.date,
    dateModified: post.date,
  };
};

export const generateBreadcrumbSchema = (items) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
};
