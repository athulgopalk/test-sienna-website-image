"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import Image from "next/image";

interface ImageUploaderProps {
  currentImage?: string;
  onFileSelect: (file: File) => void;
  label?: string;
}

export default function ImageUploader({ currentImage, onFileSelect, label = "Upload Image" }: ImageUploaderProps) {
  const [preview, setPreview] = useState<string | null>(null);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (file) {
        onFileSelect(file);
        setPreview(URL.createObjectURL(file));
      }
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [".png", ".jpg", ".jpeg", ".webp"] },
    maxFiles: 1,
  });

  const displayImage = preview || currentImage;

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors ${
          isDragActive ? "border-temple-red bg-temple-red/5" : "border-gray-200 hover:border-gray-300"
        }`}
      >
        <input {...getInputProps()} />
        {displayImage ? (
          <div className="relative w-full max-w-[200px] mx-auto aspect-video rounded-lg overflow-hidden">
            <Image src={displayImage} alt="Preview" fill className="object-cover" unoptimized />
          </div>
        ) : (
          <div className="py-4">
            <svg className="w-8 h-8 mx-auto text-gray-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
            </svg>
            <p className="text-sm text-gray-500">Drag & drop or click to upload</p>
          </div>
        )}
      </div>
    </div>
  );
}
