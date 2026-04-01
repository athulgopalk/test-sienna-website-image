"use client";

import { useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import { GalleryCategory } from "@/lib/api/endpoints";
import {
  useGalleryImages, useGalleryCategories, useUploadGalleryImage, useUpdateGalleryImage,
  useDeleteGalleryImage, useCreateGalleryCategory, useUpdateGalleryCategory, useDeleteGalleryCategory,
} from "@/lib/query/hooks";
import PageHeader from "@/components/admin/PageHeader";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import Badge from "@/components/admin/Badge";
import ImageUploader from "@/components/admin/ImageUploader";
import LoadingSpinner from "@/components/admin/LoadingSpinner";
import EmptyState from "@/components/admin/EmptyState";

export default function GalleryPage() {
  const [filterCategory, setFilterCategory] = useState("");
  const [showUpload, setShowUpload] = useState(false);
  const [showCategories, setShowCategories] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const { data: galleryData, isLoading: imagesLoading } = useGalleryImages(
    filterCategory ? { category: filterCategory } : undefined
  );
  const { data: categories = [], isLoading: categoriesLoading } = useGalleryCategories();
  const images = galleryData?.data ?? [];

  const uploadMutation = useUploadGalleryImage();
  const updateImageMutation = useUpdateGalleryImage();
  const deleteImageMutation = useDeleteGalleryImage();
  const createCategoryMutation = useCreateGalleryCategory();
  const updateCategoryMutation = useUpdateGalleryCategory();
  const deleteCategoryMutation = useDeleteGalleryCategory();

  // Upload form
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadCategory, setUploadCategory] = useState("");
  const [uploadHomePage, setUploadHomePage] = useState(false);

  // Category form
  const [newCategoryName, setNewCategoryName] = useState("");
  const [editingCategory, setEditingCategory] = useState<GalleryCategory | null>(null);
  const [editCategoryName, setEditCategoryName] = useState("");

  const loading = imagesLoading || categoriesLoading;

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadFile || !uploadCategory) { toast.error("Please select an image and category"); return; }
    if (uploadHomePage) {
      const homeCount = images.filter((i) => i.showOnHomePage).length;
      if (homeCount >= 6) { toast.error("Maximum 6 gallery images on home page."); return; }
    }
    const formData = new FormData();
    formData.append("image", uploadFile);
    formData.append("categoryId", uploadCategory);
    formData.append("showOnHomePage", String(uploadHomePage));
    try {
      await uploadMutation.mutateAsync(formData);
      toast.success("Image uploaded");
      setShowUpload(false); setUploadFile(null); setUploadCategory(""); setUploadHomePage(false);
    } catch { /* handled by interceptor */ }
  };

  const toggleHomePage = async (img: { id: string; showOnHomePage: boolean }) => {
    if (!img.showOnHomePage) {
      const homeCount = images.filter((i) => i.showOnHomePage).length;
      if (homeCount >= 6) { toast.error("Maximum 6 gallery images on home page."); return; }
    }
    setTogglingId(img.id);
    try {
      await updateImageMutation.mutateAsync({ id: img.id, data: { showOnHomePage: !img.showOnHomePage } });
      toast.success(img.showOnHomePage ? "Removed from home page" : "Added to home page");
    } catch { /* handled by interceptor */ } finally {
      setTogglingId(null);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try { await deleteImageMutation.mutateAsync(deleteId); toast.success("Image deleted"); setDeleteId(null); } catch { /* handled by interceptor */ }
  };

  const addCategory = async () => {
    if (!newCategoryName.trim()) return;
    try { await createCategoryMutation.mutateAsync({ name: newCategoryName }); toast.success("Category created"); setNewCategoryName(""); } catch { /* handled by interceptor */ }
  };

  const saveCategory = async () => {
    if (!editingCategory || !editCategoryName.trim()) return;
    try { await updateCategoryMutation.mutateAsync({ id: editingCategory.id, data: { name: editCategoryName } }); toast.success("Category updated"); setEditingCategory(null); } catch { /* handled by interceptor */ }
  };

  const removeCategory = async (id: string) => {
    try { await deleteCategoryMutation.mutateAsync(id); toast.success("Category deleted"); } catch { /* handled by interceptor */ }
  };

  if (loading) return <LoadingSpinner className="py-32" />;

  return (
    <div>
      <PageHeader title="Gallery" action={
        <div className="flex gap-2">
          <button onClick={() => setShowCategories(!showCategories)} className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors">Manage Categories</button>
          <button onClick={() => setShowUpload(true)} className="px-4 py-2 bg-temple-red text-white text-sm font-medium rounded-lg hover:bg-temple-red-dark transition-colors">Add Images</button>
        </div>
      } />

      {/* Categories Manager */}
      {showCategories && (
        <div className="bg-white rounded-xl border border-gray-100 p-6 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">Categories</h3>
          <div className="flex gap-2 mb-4">
            <input value={newCategoryName} onChange={(e) => setNewCategoryName(e.target.value)} placeholder="New category name" className="px-4 py-2 border border-gray-200 rounded-lg text-sm flex-1 outline-none focus:ring-2 focus:ring-temple-red/20" />
            <button onClick={addCategory} className="px-4 py-2 bg-temple-red text-white text-sm rounded-lg hover:bg-temple-red-dark transition-colors">Add</button>
          </div>
          <div className="space-y-2">
            {categories.map((cat) => (
              <div key={cat.id} className="flex items-center gap-3 py-2 border-b border-gray-50">
                {editingCategory?.id === cat.id ? (
                  <>
                    <input value={editCategoryName} onChange={(e) => setEditCategoryName(e.target.value)} className="px-3 py-1 border border-gray-200 rounded text-sm flex-1 outline-none" />
                    <button onClick={saveCategory} className="text-green-600 text-sm font-medium">Save</button>
                    <button onClick={() => setEditingCategory(null)} className="text-gray-500 text-sm">Cancel</button>
                  </>
                ) : (
                  <>
                    <span className="flex-1 text-sm text-gray-700">{cat.name}</span>
                    <button onClick={() => { setEditingCategory(cat); setEditCategoryName(cat.name); }} className="text-blue-600 text-sm font-medium">Edit</button>
                    <button onClick={() => removeCategory(cat.id)} className="text-red-600 text-sm font-medium">Delete</button>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upload Form */}
      {showUpload && (
        <div className="bg-white rounded-xl border border-gray-100 p-6 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">Upload Image</h3>
          <form onSubmit={handleUpload} className="space-y-4">
            <ImageUploader onFileSelect={setUploadFile} />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select value={uploadCategory} onChange={(e) => setUploadCategory(e.target.value)} required className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm bg-white outline-none focus:ring-2 focus:ring-temple-red/20">
                <option value="">Select category</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={uploadHomePage} onChange={(e) => setUploadHomePage(e.target.checked)} className="w-4 h-4 rounded border-gray-300 text-temple-red focus:ring-temple-red" />
              <span className="text-sm text-gray-700">Show on Home Page</span>
            </label>
            <div className="flex gap-3">
              <button type="submit" disabled={uploadMutation.isPending} className="px-6 py-2 bg-temple-red text-white text-sm font-medium rounded-lg disabled:opacity-50">{uploadMutation.isPending ? "Uploading..." : "Upload"}</button>
              <button type="button" onClick={() => setShowUpload(false)} className="px-6 py-2 bg-gray-100 text-gray-700 text-sm rounded-lg">Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* Filter */}
      <div className="mb-6">
        <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} className="px-4 py-2 border border-gray-200 rounded-xl text-sm bg-white outline-none">
          <option value="">All Categories</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      {/* Image Grid */}
      {images.length === 0 ? (
        <EmptyState title="No images yet" description="Upload images to get started" />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((img) => (
            <div key={img.id} className="group relative bg-white rounded-xl border border-gray-100 overflow-hidden">
              <div className="relative aspect-square">
                <Image src={img.imageUrl} alt="" fill className="object-cover" unoptimized />
                {togglingId === img.id ? (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <div className="w-8 h-8 border-3 border-white border-t-transparent rounded-full animate-spin" />
                  </div>
                ) : (
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                    <button onClick={() => toggleHomePage(img)} className="px-3 py-1 bg-white text-xs font-medium rounded-lg hover:bg-gray-100 transition-colors">{img.showOnHomePage ? "Remove from Home" : "Add to Home"}</button>
                    <button onClick={() => setDeleteId(img.id)} className="px-3 py-1 bg-red-600 text-white text-xs font-medium rounded-lg hover:bg-red-700 transition-colors">Delete</button>
                  </div>
                )}
              </div>
              <div className="p-2 flex items-center justify-between">
                <span className="text-xs text-gray-500">{img.category?.name}</span>
                {img.showOnHomePage && <Badge variant="success">Home</Badge>}
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog isOpen={!!deleteId} title="Delete Image" message="Are you sure?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} loading={deleteImageMutation.isPending} />
    </div>
  );
}
