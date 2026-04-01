"use client";

import { useVisitorTracking } from "@/lib/hooks/useVisitorTracking";

export default function VisitorTracker() {
  useVisitorTracking();
  return null;
}
