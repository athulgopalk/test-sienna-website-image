export const serviceAreas = [
  {
    id: 'dubai-marina',
    name: 'Dubai Marina',
    nameAr: 'دبي مارينا',
    slug: 'dubai-marina-home-salon',
    description: 'Premium home beauty services for Dubai Marina residents. Luxury spa treatments, professional makeup, and expert beauty care delivered to your Marina waterfront home, apartment, or yacht.',
    descriptionAr: 'خدمات تجميل منزلية فاخرة لسكان دبي مارينا. علاجات سبا فاخرة ومكياج احترافي وعناية بالجمال تُقدم إلى منزلك أو يختك على الواجهة البحرية.',
    image: '/images/dubai-skyline.jpg',
    landmarks: ['JBR Walk', 'Marina Walk', 'Marina Mall'],
    landmarksAr: ['ممشى جي بي آر', 'ممشى المارينا', 'مارينا مول'],
    features: ['Waterfront Properties', 'High-Rise Apartments', 'Yacht Services', 'Same-Day Booking'],
    deliveryTime: '30-45 min',
    popular: true
  },
  {
    id: 'downtown-dubai',
    name: 'Downtown Dubai',
    nameAr: 'وسط مدينة دبي',
    slug: 'downtown-dubai-home-beauty',
    description: 'Experience luxury home beauty services in Downtown Dubai. Our expert therapists serve residents of Burj Khalifa, Dubai Mall area, Business Bay, and DIFC with premium spa and beauty treatments.',
    descriptionAr: 'استمتعي بخدمات التجميل المنزلية الفاخرة في وسط مدينة دبي. معالجاتنا الخبيرات يخدمن سكان برج خليفة ومنطقة دبي مول وخليج الأعمال.',
    image: '/images/dubai-marina.jpg',
    landmarks: ['Burj Khalifa', 'Dubai Mall', 'Business Bay'],
    landmarksAr: ['برج خليفة', 'دبي مول', 'خليج الأعمال'],
    features: ['Premium Locations', 'Corporate Services', 'Hotel Visits', 'VIP Treatment'],
    deliveryTime: '30-45 min',
    popular: true
  },
  {
    id: 'palm-jumeirah',
    name: 'Palm Jumeirah',
    nameAr: 'نخلة جميرا',
    slug: 'palm-jumeirah-beauty-services',
    description: 'Exclusive home beauty services for Palm Jumeirah villas and apartments. From the Trunk to the Crescent, we bring luxury spa experiences to your beachfront residence.',
    descriptionAr: 'خدمات تجميل منزلية حصرية لفلل وشقق نخلة جميرا. من الجذع إلى الهلال، نجلب تجارب السبا الفاخرة إلى مقر إقامتك على الشاطئ.',
    image: '/images/dubai-palm.jpg',
    landmarks: ['Atlantis', 'Palm West Beach', 'Nakheel Mall'],
    landmarksAr: ['أتلانتس', 'شاطئ بالم ويست', 'نخيل مول'],
    features: ['Villa Services', 'Beach Properties', 'Privacy Focused', 'Flexible Timing'],
    deliveryTime: '40-60 min',
    popular: true
  },
  {
    id: 'jumeirah',
    name: 'Jumeirah',
    nameAr: 'جميرا',
    slug: 'jumeirah-home-spa-services',
    description: 'Home beauty and spa services across Jumeirah 1, 2, 3, and Umm Suqeim. We cater to the beautiful villa communities with personalized luxury treatments.',
    descriptionAr: 'خدمات التجميل والسبا المنزلية في جميرا 1 و2 و3 وأم سقيم. نقدم علاجات فاخرة مخصصة لمجتمعات الفلل الجميلة.',
    image: '/images/dubai-hotel.jpg',
    landmarks: ['Jumeirah Beach', 'City Walk', 'La Mer'],
    landmarksAr: ['شاطئ جميرا', 'سيتي ووك', 'لا مير'],
    features: ['Villa Communities', 'Beach Access', 'Family Friendly', 'Group Bookings'],
    deliveryTime: '30-45 min',
    popular: true
  },
  {
    id: 'emirates-hills',
    name: 'Emirates Hills',
    nameAr: 'تلال الإمارات',
    slug: 'emirates-hills-luxury-beauty',
    description: 'Ultra-luxury home beauty services for Emirates Hills residents. Discreet, professional spa and beauty treatments for Dubai\'s most prestigious address.',
    descriptionAr: 'خدمات تجميل منزلية فائقة الفخامة لسكان تلال الإمارات. علاجات سبا وتجميل احترافية وسرية لأرقى عناوين دبي.',
    image: '/images/luxury-villa.jpg',
    landmarks: ['Montgomerie Golf', 'The Meadows', 'The Lakes'],
    landmarksAr: ['مونتغمري غولف', 'ذا ميدوز', 'ذا ليكس'],
    features: ['Ultra-Luxury', 'Private Estates', 'Concierge Service', 'Premium Products'],
    deliveryTime: '40-60 min',
    popular: true
  },
  {
    id: 'arabian-ranches',
    name: 'Arabian Ranches',
    nameAr: 'المرابع العربية',
    slug: 'arabian-ranches-home-beauty',
    description: 'Professional home beauty services for Arabian Ranches community. Serving AR1, AR2, and AR3 with expert spa treatments in your family home.',
    descriptionAr: 'خدمات تجميل منزلية احترافية لمجتمع المرابع العربية. نخدم المرابع 1 و2 و3 بعلاجات سبا متخصصة في منزلك العائلي.',
    image: '/images/suburban-house.jpg',
    landmarks: ['Polo Club', 'Golf Club', 'Ranches Souk'],
    landmarksAr: ['نادي البولو', 'نادي الغولف', 'سوق الرانشز'],
    features: ['Family Community', 'Villa Services', 'Weekend Specials', 'Kids Friendly'],
    deliveryTime: '45-60 min',
    popular: true
  }
];

export const getAreaBySlug = (slug) => {
  return serviceAreas.find(area => area.slug === slug);
};

export const getPopularAreas = () => {
  return serviceAreas.filter(area => area.popular);
};
