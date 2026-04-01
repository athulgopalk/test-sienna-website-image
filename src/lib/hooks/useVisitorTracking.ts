"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackVisit } from "@/lib/api/endpoints";

export function useVisitorTracking() {
  const pathname = usePathname();

  useEffect(() => {
    const track = async () => {
      try {
        let visitId = sessionStorage.getItem("visitId");
        if (!visitId) {
          visitId = crypto.randomUUID();
          sessionStorage.setItem("visitId", visitId);
        }

        let geoData: { ip?: string; country?: string; countryCode?: string; region?: string; city?: string } = {};
        try {
          const res = await fetch("https://ipapi.co/json/");
          if (res.ok) {
            const data = await res.json();
            geoData = {
              ip: data.ip,
              country: data.country_name,
              countryCode: data.country_code,
              region: data.region,
              city: data.city,
            };
          }
        } catch {
          // silent
        }

        const page = `${window.location.origin}${pathname}`;
        trackVisit({ visitId, page, ...geoData }).catch(() => {
          console.warn("Failed to track visit");
        });
      } catch {
        console.warn("Visitor tracking error");
      }
    };

    track();
  }, [pathname]);
}
