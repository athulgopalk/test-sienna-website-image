"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";
import {
  getOfferings,
  createOffering,
  updateOffering,
  deleteOffering,
  getCeremonies,
  createCeremony,
  updateCeremony,
  deleteCeremony,
  getGuidelines,
  createGuideline,
  updateGuideline,
  deleteGuideline,
  reorderGuidelines,
  getGalleryImages,
  getGalleryCategories,
  uploadGalleryImage,
  updateGalleryImage,
  deleteGalleryImage,
  createGalleryCategory,
  updateGalleryCategory,
  deleteGalleryCategory,
  getFestivals,
  createFestival,
  updateFestival,
  deleteFestival,
  getLeads,
  markLeadRead,
  deleteLead,
  getAnalyticsSummary,
  getModuleSummary,
  getWebsiteImages,
  uploadWebsiteImage,
} from "@/lib/api/endpoints";
import { queryKeys } from "./keys";

// ─── Offerings ──────────────────────────────────────────────────

export function useOfferings(params?: object) {
  return useQuery({
    queryKey: queryKeys.offerings.list(params),
    queryFn: () => getOfferings(params),
  });
}

export function useCreateOffering() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: FormData) => createOffering(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.offerings.all });
      qc.invalidateQueries({ queryKey: queryKeys.analytics.modules() });
    },
  });
}

export function useUpdateOffering() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: FormData }) =>
      updateOffering(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.offerings.all });
    },
  });
}

export function useDeleteOffering() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteOffering(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.offerings.all });
      qc.invalidateQueries({ queryKey: queryKeys.analytics.modules() });
    },
  });
}

// ─── Ceremonies ─────────────────────────────────────────────────

export function useCeremonies(params?: object) {
  return useQuery({
    queryKey: queryKeys.ceremonies.list(params),
    queryFn: () => getCeremonies(params),
  });
}

export function useCreateCeremony() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: FormData) => createCeremony(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.ceremonies.all });
      qc.invalidateQueries({ queryKey: queryKeys.analytics.modules() });
    },
  });
}

export function useUpdateCeremony() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: FormData }) =>
      updateCeremony(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.ceremonies.all });
    },
  });
}

export function useDeleteCeremony() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteCeremony(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.ceremonies.all });
      qc.invalidateQueries({ queryKey: queryKeys.analytics.modules() });
    },
  });
}

// ─── Guidelines ─────────────────────────────────────────────────

export function useGuidelines() {
  return useQuery({
    queryKey: queryKeys.guidelines.list(),
    queryFn: () => getGuidelines(),
  });
}

export function useCreateGuideline() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: object) => createGuideline(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.guidelines.all });
    },
  });
}

export function useUpdateGuideline() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: object }) =>
      updateGuideline(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.guidelines.all });
    },
  });
}

export function useDeleteGuideline() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteGuideline(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.guidelines.all });
    },
  });
}

export function useReorderGuidelines() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (ids: string[]) => reorderGuidelines(ids),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.guidelines.all });
    },
  });
}

// ─── Gallery ────────────────────────────────────────────────────

export function useGalleryImages(params?: object) {
  return useQuery({
    queryKey: queryKeys.gallery.images(params),
    queryFn: () => getGalleryImages(params),
    placeholderData: keepPreviousData,
  });
}

export function useGalleryCategories() {
  return useQuery({
    queryKey: queryKeys.gallery.categories(),
    queryFn: () => getGalleryCategories(),
    select: (data) =>
      Array.isArray(data) ? data : (data as unknown as { data: typeof data })?.data ?? [],
  });
}

export function useUploadGalleryImage() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: FormData) => uploadGalleryImage(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.gallery.all });
      qc.invalidateQueries({ queryKey: queryKeys.analytics.modules() });
    },
  });
}

export function useUpdateGalleryImage() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: object }) =>
      updateGalleryImage(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.gallery.images() });
    },
  });
}

export function useDeleteGalleryImage() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteGalleryImage(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.gallery.all });
      qc.invalidateQueries({ queryKey: queryKeys.analytics.modules() });
    },
  });
}

export function useCreateGalleryCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: object) => createGalleryCategory(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.gallery.categories() });
    },
  });
}

export function useUpdateGalleryCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: object }) =>
      updateGalleryCategory(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.gallery.categories() });
    },
  });
}

export function useDeleteGalleryCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteGalleryCategory(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.gallery.all });
    },
  });
}

// ─── Festivals ──────────────────────────────────────────────────

export function useFestivals(params?: object) {
  return useQuery({
    queryKey: queryKeys.festivals.list(params),
    queryFn: () => getFestivals(params),
  });
}

export function useCreateFestival() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: FormData) => createFestival(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.festivals.all });
      qc.invalidateQueries({ queryKey: queryKeys.analytics.modules() });
    },
  });
}

export function useUpdateFestival() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: FormData }) =>
      updateFestival(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.festivals.all });
    },
  });
}

export function useDeleteFestival() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteFestival(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.festivals.all });
      qc.invalidateQueries({ queryKey: queryKeys.analytics.modules() });
    },
  });
}

// ─── Leads ──────────────────────────────────────────────────────

export function useLeads(params?: object) {
  return useQuery({
    queryKey: queryKeys.leads.list(params),
    queryFn: () => getLeads(params),
    placeholderData: keepPreviousData,
  });
}

export function useMarkLeadRead() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => markLeadRead(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.leads.all });
    },
  });
}

export function useDeleteLead() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteLead(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.leads.all });
      qc.invalidateQueries({ queryKey: queryKeys.analytics.modules() });
    },
  });
}

// ─── Analytics ──────────────────────────────────────────────────

export function useAnalyticsSummary() {
  return useQuery({
    queryKey: queryKeys.analytics.summary(),
    queryFn: () => getAnalyticsSummary(),
    staleTime: 30 * 1000,
  });
}

export function useModuleSummary() {
  return useQuery({
    queryKey: queryKeys.analytics.modules(),
    queryFn: () => getModuleSummary(),
  });
}

// ─── Website Images ─────────────────────────────────────────────

export function useWebsiteImages() {
  return useQuery({
    queryKey: queryKeys.websiteImages.list(),
    queryFn: () => getWebsiteImages(),
    staleTime: 5 * 60 * 1000,
  });
}

export function useUploadWebsiteImage() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: FormData) => uploadWebsiteImage(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.websiteImages.all });
    },
  });
}
