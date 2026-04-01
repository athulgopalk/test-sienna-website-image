import { get, post, authGet, authPost, authPut, authDelete } from "./client";

// ─── Auth ────────────────────────────────────────────────────────
export interface LoginDto {
  email: string;
  password: string;
}

export interface AuthUser {
  id: string;
  email: string;
  name: string;
}

export interface LoginResponse {
  accessToken: string;
  user: AuthUser;
}

export const loginAdmin = (data: LoginDto) => post<LoginResponse>("/auth/login", data);
export const logoutAdmin = () => post("/auth/logout");
export const getMe = () => authGet<AuthUser>("/auth/me");

// ─── Analytics ───────────────────────────────────────────────────
export interface VisitDto {
  visitId: string;
  page: string;
  ip?: string;
  country?: string;
  countryCode?: string;
  region?: string;
  city?: string;
}

export interface AnalyticsSummary {
  totalVisits: number;
  uniqueVisitors: number;
  revisits: number;
  todayVisits: number;
  topCountries: { country: string; countryCode: string; count: number }[];
  topPages: { page: string; count: number }[];
  recentVisits: { visitId: string; page: string; country: string; city: string; createdAt: string }[];
}

export interface ModuleSummary {
  totalOfferings: number;
  totalCeremonies: number;
  totalGalleryImages: number;
  totalFestivals: number;
  totalLeads: number;
  homePageOfferings: number;
  homePageCeremonies: number;
  homePageGalleryImages: number;
}

export const trackVisit = (data: VisitDto) => post("/analytics/visit", data);
export const getAnalyticsSummary = () => authGet<AnalyticsSummary>("/analytics/summary");
export const getModuleSummary = () => authGet<ModuleSummary>("/analytics/module-summary");

// ─── Website Images ──────────────────────────────────────────────
export interface WebsiteImage {
  id: string;
  key: string;
  page: string;
  sectionName: string;
  imageUrl: string;
  updatedAt: string;
}

export const getWebsiteImages = () => get<WebsiteImage[]>("/website-images");
export const uploadWebsiteImage = (data: FormData) =>
  authPost<WebsiteImage>("/website-images/upload", data, {
    headers: { "Content-Type": "multipart/form-data" },
  });

// ─── Offerings ───────────────────────────────────────────────────
export interface MultiLangText {
  en: string;
  hi?: string;
  it?: string;
  kn?: string;
  ml?: string;
  ta?: string;
  te?: string;
  [key: string]: string | undefined;
}

export interface Offering {
  id: string;
  icon: string;
  title: MultiLangText;
  description: MultiLangText;
  price: number;
  showOnHomePage: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface OfferingsResponse {
  data: Offering[];
  total: number;
}

export const getOfferings = (params?: object) => get<OfferingsResponse>("/offerings", params);
export const getOffering = (id: string) => get<Offering>(`/offerings/${id}`);
export const createOffering = (data: FormData) =>
  authPost<Offering>("/offerings", data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
export const updateOffering = (id: string, data: FormData) =>
  authPut<Offering>(`/offerings/${id}`, data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
export const deleteOffering = (id: string) => authDelete(`/offerings/${id}`);

// ─── Ceremonies ──────────────────────────────────────────────────
export interface Ceremony {
  id: string;
  image: string;
  title: MultiLangText;
  description: MultiLangText;
  showOnHomePage: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CeremoniesResponse {
  data: Ceremony[];
  total: number;
}

export const getCeremonies = (params?: object) => get<CeremoniesResponse>("/ceremonies", params);
export const getCeremony = (id: string) => get<Ceremony>(`/ceremonies/${id}`);
export const createCeremony = (data: FormData) =>
  authPost<Ceremony>("/ceremonies", data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
export const updateCeremony = (id: string, data: FormData) =>
  authPut<Ceremony>(`/ceremonies/${id}`, data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
export const deleteCeremony = (id: string) => authDelete(`/ceremonies/${id}`);

// ─── Guidelines ──────────────────────────────────────────────────
export interface Guideline {
  id: string;
  title: MultiLangText;
  description: MultiLangText;
  sortOrder: number;
}

export interface GuidelinesResponse {
  data: Guideline[];
}

export const getGuidelines = () => get<GuidelinesResponse>("/guidelines");
export const createGuideline = (data: object) => authPost<Guideline>("/guidelines", data);
export const updateGuideline = (id: string, data: object) => authPut<Guideline>(`/guidelines/${id}`, data);
export const deleteGuideline = (id: string) => authDelete(`/guidelines/${id}`);
export const reorderGuidelines = (ids: string[]) => authPut("/guidelines/reorder", { ids });

// ─── Gallery ─────────────────────────────────────────────────────
export interface GalleryCategory {
  id: string;
  name: string;
}

export interface GalleryImage {
  id: string;
  imageUrl: string;
  category: GalleryCategory;
  showOnHomePage: boolean;
  createdAt: string;
}

export interface GalleryResponse {
  data: GalleryImage[];
  total: number;
}

export const getGalleryCategories = () => get<GalleryCategory[]>("/gallery/categories");
export const createGalleryCategory = (data: object) => authPost<GalleryCategory>("/gallery/categories", data);
export const updateGalleryCategory = (id: string, data: object) => authPut<GalleryCategory>(`/gallery/categories/${id}`, data);
export const deleteGalleryCategory = (id: string) => authDelete(`/gallery/categories/${id}`);
export const getGalleryImages = (params?: object) => get<GalleryResponse>("/gallery", params);
export const uploadGalleryImage = (data: FormData) =>
  authPost<GalleryImage>("/gallery", data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
export const updateGalleryImage = (id: string, data: object) => authPut<GalleryImage>(`/gallery/${id}`, data);
export const deleteGalleryImage = (id: string) => authDelete(`/gallery/${id}`);

// ─── Festivals ───────────────────────────────────────────────────
export interface Festival {
  id: string;
  image: string;
  title: MultiLangText;
  description: MultiLangText;
  startDate: string;
  endDate?: string;
  showOnHomePage: boolean;
  createdAt: string;
}

export interface FestivalsResponse {
  data: Festival[];
  total: number;
}

export const getFestivals = (params?: object) => get<FestivalsResponse>("/festivals", params);
export const getFestival = (id: string) => get<Festival>(`/festivals/${id}`);
export const createFestival = (data: FormData) =>
  authPost<Festival>("/festivals", data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
export const updateFestival = (id: string, data: FormData) =>
  authPut<Festival>(`/festivals/${id}`, data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
export const deleteFestival = (id: string) => authDelete(`/festivals/${id}`);

// ─── Leads ───────────────────────────────────────────────────────
export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface LeadsResponse {
  data: Lead[];
  total: number;
  page: number;
  limit: number;
}

export const submitLead = (data: object) => post("/leads", data);
export const getLeads = (params?: object) => authGet<LeadsResponse>("/leads", params);
export const markLeadRead = (id: string) => authPut(`/leads/${id}/read`);
export const deleteLead = (id: string) => authDelete(`/leads/${id}`);
