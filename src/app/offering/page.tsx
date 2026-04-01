"use client";

import OfferingHero from "@/components/pages/offering/OfferingHero";
import OfferingsList from "@/components/pages/offering/OfferingsList";
import CustomOfferingCTA from "@/components/pages/offering/CustomOfferingCTA";

export default function OfferingPage() {
  return (
    <>
      <OfferingHero />
      <OfferingsList />
      <CustomOfferingCTA />
    </>
  );
}
