export const queryKeys = {
  offerings: {
    all: ["offerings"] as const,
    list: (params?: object) => ["offerings", "list", params] as const,
  },
  ceremonies: {
    all: ["ceremonies"] as const,
    list: (params?: object) => ["ceremonies", "list", params] as const,
  },
  guidelines: {
    all: ["guidelines"] as const,
    list: () => ["guidelines", "list"] as const,
  },
  gallery: {
    all: ["gallery"] as const,
    images: (params?: object) => ["gallery", "images", params] as const,
    categories: () => ["gallery", "categories"] as const,
  },
  festivals: {
    all: ["festivals"] as const,
    list: (params?: object) => ["festivals", "list", params] as const,
  },
  leads: {
    all: ["leads"] as const,
    list: (params?: object) => ["leads", "list", params] as const,
  },
  analytics: {
    all: ["analytics"] as const,
    summary: () => ["analytics", "summary"] as const,
    modules: () => ["analytics", "modules"] as const,
  },
  websiteImages: {
    all: ["website-images"] as const,
    list: () => ["website-images", "list"] as const,
  },
};
