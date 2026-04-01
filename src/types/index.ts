export interface NavLink {
  href: string;
  labelKey: string;
}

export interface Language {
  code: string;
  name: string;
  nativeName: string;
}

export interface Offering {
  id: string;
  titleKey: string;
  descriptionKey: string;
  price?: number;
}

export interface Deity {
  id: string;
  nameKey: string;
  image: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  aspect?: string;
}
