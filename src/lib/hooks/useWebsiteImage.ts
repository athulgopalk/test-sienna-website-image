"use client";

import { useQuery } from "@tanstack/react-query";
import { getWebsiteImages } from "@/lib/api/endpoints";
import { queryKeys } from "@/lib/query/keys";

export function useWebsiteImage(key: string, fallback: string) {
  const { data, isLoading } = useQuery({
    queryKey: queryKeys.websiteImages.list(),
    queryFn: () => getWebsiteImages(),
    staleTime: 5 * 60 * 1000,
  });

  if (isLoading) {
    return { url: "", isLoading: true as const };
  }

  const found = data?.find((img) => img.key === key);
  return { url: found?.imageUrl || fallback, isLoading: false as const };
}
