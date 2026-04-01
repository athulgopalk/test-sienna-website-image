"use client";

export function Shimmer({ className = "" }: { className?: string }) {
  return <div className={`shimmer-animate ${className}`} />;
}
