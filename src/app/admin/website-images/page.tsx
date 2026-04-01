"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import { useDropzone } from "react-dropzone";
import { useWebsiteImages, useUploadWebsiteImage } from "@/lib/query/hooks";
import PageHeader from "@/components/admin/PageHeader";
import LoadingSpinner from "@/components/admin/LoadingSpinner";

const IMAGE_SECTIONS = {
  "Home Page": [
    { key: "home_hero", name: "Hero Section" },
    { key: "home_about", name: "About the Devasthanam" },
    { key: "home_deities_1", name: "Divine Deities - Image 1" },
    { key: "home_deities_2", name: "Divine Deities - Image 2" },
  ],
  "About Us Page": [
    { key: "about_hero", name: "Hero Section" },
    { key: "about_heritage", name: "Temple Heritage" },
    { key: "about_deity_vishnumaya", name: "Deity - Lord Vishnumaya" },
    { key: "about_deity_bhadrakali", name: "Deity - Goddess Bhadrakali" },
    { key: "about_deity_puliyambilli", name: "Deity - Puliyambilli" },
    { key: "about_deity_yogishwara", name: "Deity - Yogishwara" },
    { key: "about_deity_karimkutty", name: "Deity - Karimkutty Swami" },
    { key: "about_deity_naagam", name: "Deity - Naagas (Divine Serpent Worship)" },
    { key: "about_deity_gulikan", name: "Deity - Vetta Gulikan" },
    { key: "about_deity_kaalabhairavan", name: "Deity - Kaalabhairavan Swamy" },
  ],
  "Other Pages": [
    { key: "offering_hero", name: "Offering Page Hero" },
    { key: "contact_hero", name: "Contact Page Hero" },
    { key: "gallery_hero", name: "Gallery Page Hero" },
    { key: "ceremonies_hero", name: "Ceremonies Page Hero" },
    { key: "festivals_hero", name: "Festivals Page Hero" },
  ],
};

function SectionCard({
  sectionKey,
  name,
  imageUrl,
  uploading,
  onUpload,
}: {
  sectionKey: string;
  name: string;
  imageUrl?: string;
  uploading: boolean;
  onUpload: (file: File) => void;
}) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (file) onUpload(file);
    },
    [onUpload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [".png", ".jpg", ".jpeg", ".webp"] },
    maxFiles: 1,
    disabled: uploading,
  });

  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
      {/* Image area / Upload zone */}
      <div
        {...getRootProps()}
        className={`relative aspect-[16/9] cursor-pointer transition-colors ${
          isDragActive ? "bg-temple-red/5" : "bg-gray-50"
        } ${uploading ? "pointer-events-none" : ""}`}
      >
        <input {...getInputProps()} />

        {imageUrl ? (
          <>
            <Image
              src={imageUrl}
              alt={name}
              fill
              className="object-cover"
              unoptimized
            />
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-black/0 hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 hover:opacity-100">
              <div className="bg-white rounded-lg px-4 py-2 flex items-center gap-2 shadow-lg">
                <svg
                  className="w-4 h-4 text-gray-700"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
                  />
                </svg>
                <span className="text-sm font-medium text-gray-700">
                  Replace Image
                </span>
              </div>
            </div>
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-t-xl m-0">
            <svg
              className={`w-10 h-10 mb-2 ${isDragActive ? "text-temple-red" : "text-gray-300"}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0023.25 18.75V5.25A2.25 2.25 0 0021 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z"
              />
            </svg>
            <p className="text-sm text-gray-400">
              {isDragActive ? "Drop image here" : "Click or drag to upload"}
            </p>
          </div>
        )}

        {/* Uploading overlay */}
        {uploading && (
          <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 border-2 border-temple-red border-t-transparent rounded-full animate-spin" />
              <span className="text-sm font-medium text-gray-700">
                Uploading...
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Label */}
      <div className="px-4 py-3 border-t border-gray-50">
        <h3 className="text-sm font-semibold text-gray-900">{name}</h3>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs text-gray-400">{sectionKey}</span>
          {imageUrl ? (
            <span className="inline-flex items-center gap-1 text-xs text-green-600">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              Active
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-xs text-amber-600">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              No image
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function WebsiteImagesPage() {
  const { data: images = [], isLoading: loading } = useWebsiteImages();
  const uploadMutation = useUploadWebsiteImage();
  const [selectedPage, setSelectedPage] = useState<string>("Home Page");
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);

  const handleUpload = async (key: string, file: File) => {
    setUploadingKey(key);
    const formData = new FormData();
    formData.append("key", key);
    formData.append("image", file);
    try {
      await uploadMutation.mutateAsync(formData);
      toast.success("Image updated successfully");
    } catch {
      // handled by interceptor
    } finally {
      setUploadingKey(null);
    }
  };

  const getImageUrl = (key: string) => {
    const img = images.find((i) => i.key === key);
    return img?.imageUrl;
  };

  if (loading) return <LoadingSpinner className="py-32" />;

  const pages = Object.keys(IMAGE_SECTIONS) as (keyof typeof IMAGE_SECTIONS)[];
  const sections = IMAGE_SECTIONS[selectedPage as keyof typeof IMAGE_SECTIONS] || [];

  return (
    <div>
      <PageHeader title="Website Images" />

      {/* Page tabs */}
      <div className="flex gap-2 mb-6">
        {pages.map((page) => (
          <button
            key={page}
            onClick={() => setSelectedPage(page)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              selectedPage === page
                ? "bg-temple-red text-white"
                : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
            }`}
          >
            {page}
          </button>
        ))}
      </div>

      {/* Section grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {sections.map((section) => (
          <SectionCard
            key={section.key}
            sectionKey={section.key}
            name={section.name}
            imageUrl={getImageUrl(section.key)}
            uploading={uploadingKey === section.key}
            onUpload={(file) => handleUpload(section.key, file)}
          />
        ))}
      </div>
    </div>
  );
}
