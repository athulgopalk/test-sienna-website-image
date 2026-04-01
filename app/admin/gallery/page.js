'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaTrash, FaEdit, FaUpload, FaTimes, FaSpinner, FaCheck } from 'react-icons/fa';
import AdminHeader from '@/components/admin/AdminHeader';
import { apiClient } from '@/lib/api-client';

export default function GalleryPage() {
  const [images, setImages] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [altText, setAltText] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [editingImage, setEditingImage] = useState(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchImages();
  }, [filterCategory, page]);

  const fetchCategories = async () => {
    try {
      const data = await apiClient.get('/api/categories?type=gallery');
      setCategories(data.data || []);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchImages = async () => {
    try {
      const endpoint = filterCategory === 'all' 
        ? `/api/gallery?page=${page}&limit=12`
        : `/api/gallery?page=${page}&limit=12&category=${filterCategory}`;
      const data = await apiClient.get(endpoint);
      setImages(data.data || []);
      setTotalPages(data.totalPages || 1);
    } catch (error) {
      console.error('Error fetching images:', error);
    }
    setLoading(false);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files).slice(0, 3);
    setSelectedFiles(files);
  };

  const handleUpload = async () => {
    if (!selectedFiles.length || !selectedCategory) {
      alert('Please select files and a category');
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      selectedFiles.forEach(file => formData.append('images', file));
      formData.append('categoryId', selectedCategory);
      formData.append('altText', altText);

      await apiClient.post('/api/gallery', formData, true);
      setShowUploadModal(false);
      setSelectedFiles([]);
      setSelectedCategory('');
      setAltText('');
      fetchImages();
    } catch (error) {
      alert(error.message);
    }
    setUploading(false);
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this image?')) return;
    try {
      await apiClient.delete(`/api/gallery/${id}`);
      fetchImages();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleUpdate = async () => {
    if (!editingImage) return;
    try {
      await apiClient.put(`/api/gallery/${editingImage._id}`, {
        categoryId: editingImage.category._id || editingImage.category,
        altText: editingImage.altText,
      });
      setEditingImage(null);
      fetchImages();
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="flex-1">
      <AdminHeader title="Gallery Management" />
      
      <div className="p-6">
        {/* Actions Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <select
              value={filterCategory}
              onChange={(e) => { setFilterCategory(e.target.value); setPage(1); }}
              className="px-4 py-2 bg-[#2A2A45] border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#85456B] cursor-pointer"
            >
              <option value="all" className="bg-[#2A2A45] text-white">All Categories</option>
              {categories.map(cat => (
                <option key={cat._id} value={cat.slug} className="bg-[#2A2A45] text-white">{cat.name}</option>
              ))}
            </select>
          </div>
          
          <button
            onClick={() => setShowUploadModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#85456B] to-[#6E3858] text-white rounded-xl hover:shadow-lg hover:shadow-[#85456B]/30 transition-all"
          >
            <FaPlus className="w-4 h-4" />
            Upload Images
          </button>
        </div>

        {/* Gallery Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-2 border-[#85456B] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : images.length > 0 ? (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {images.map((image) => (
                <motion.div
                  key={image._id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="relative group aspect-square rounded-xl overflow-hidden bg-[#1A1A2E] border border-white/10"
                >
                  <img
                    src={apiClient.getImageUrl(image.imageUrl)}
                    alt={image.altText}
                    className="w-full h-full object-cover"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <p className="text-xs text-white/80 truncate">{image.altText}</p>
                      <p className="text-[10px] text-[#85456B]">{image.category?.name}</p>
                    </div>
                    <div className="absolute top-2 right-2 flex gap-2">
                      <button
                        onClick={() => setEditingImage(image)}
                        className="w-8 h-8 rounded-lg bg-white/20 backdrop-blur flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                      >
                        <FaEdit className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => handleDelete(image._id)}
                        className="w-8 h-8 rounded-lg bg-red-500/50 backdrop-blur flex items-center justify-center text-white hover:bg-red-500/70 transition-colors"
                      >
                        <FaTrash className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 rounded-xl bg-white/5 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/10 transition-colors"
                >
                  Previous
                </button>
                <span className="text-white/60 px-4">{page} / {totalPages}</span>
                <button
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="px-4 py-2 rounded-xl bg-white/5 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/10 transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-20">
            <FaUpload className="w-12 h-12 text-white/20 mx-auto mb-4" />
            <p className="text-white/60">No images yet. Upload some!</p>
          </div>
        )}
      </div>

      {/* Upload Modal */}
      <AnimatePresence>
        {showUploadModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowUploadModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#1A1A2E] rounded-2xl p-6 w-full max-w-md border border-white/10"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-display text-white">Upload Images</h2>
                <button onClick={() => setShowUploadModal(false)} className="text-white/60 hover:text-white">
                  <FaTimes className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                {/* File Input */}
                <div>
                  <label className="block text-sm text-white/70 mb-2">Select Images (max 3)</label>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleFileSelect}
                    className="w-full text-white/60 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-[#85456B] file:text-white file:cursor-pointer"
                  />
                  {selectedFiles.length > 0 && (
                    <p className="text-xs text-green-400 mt-2">
                      <FaCheck className="inline mr-1" /> {selectedFiles.length} file(s) selected
                    </p>
                  )}
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm text-white/70 mb-2">Category</label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-4 py-3 bg-[#2A2A45] border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#85456B] appearance-none cursor-pointer"
                    style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='white'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '20px' }}
                  >
                    <option value="" className="bg-[#2A2A45] text-white">Select a category</option>
                    {categories.map(cat => (
                      <option key={cat._id} value={cat._id} className="bg-[#2A2A45] text-white">{cat.name}</option>
                    ))}
                  </select>
                </div>

                {/* Alt Text */}
                <div>
                  <label className="block text-sm text-white/70 mb-2">Alt Text (optional)</label>
                  <input
                    type="text"
                    value={altText}
                    onChange={(e) => setAltText(e.target.value)}
                    placeholder="Describe the image"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#85456B]"
                  />
                </div>

                <button
                  onClick={handleUpload}
                  disabled={uploading || !selectedFiles.length || !selectedCategory}
                  className="w-full py-3 bg-gradient-to-r from-[#85456B] to-[#6E3858] text-white rounded-xl hover:shadow-lg hover:shadow-[#85456B]/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {uploading ? (
                    <><FaSpinner className="w-4 h-4 animate-spin" /> Uploading...</>
                  ) : (
                    <><FaUpload className="w-4 h-4" /> Upload Images</>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Edit Modal */}
      <AnimatePresence>
        {editingImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setEditingImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#1A1A2E] rounded-2xl p-6 w-full max-w-md border border-white/10"
            >
              <h2 className="text-xl font-display text-white mb-6">Edit Image</h2>
              
              <div className="space-y-4">
                <img
                  src={apiClient.getImageUrl(editingImage.imageUrl)}
                  alt={editingImage.altText}
                  className="w-full h-48 object-cover rounded-xl"
                />

                <div>
                  <label className="block text-sm text-white/70 mb-2">Category</label>
                  <select
                    value={editingImage.category?._id || editingImage.category}
                    onChange={(e) => setEditingImage({...editingImage, category: { _id: e.target.value }})}
                    className="w-full px-4 py-3 bg-[#2A2A45] border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#85456B] cursor-pointer"
                  >
                    {categories.map(cat => (
                      <option key={cat._id} value={cat._id} className="bg-[#2A2A45] text-white">{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-white/70 mb-2">Alt Text</label>
                  <input
                    type="text"
                    value={editingImage.altText}
                    onChange={(e) => setEditingImage({...editingImage, altText: e.target.value})}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#85456B]"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setEditingImage(null)}
                    className="flex-1 py-3 bg-white/5 text-white rounded-xl hover:bg-white/10 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleUpdate}
                    className="flex-1 py-3 bg-gradient-to-r from-[#85456B] to-[#6E3858] text-white rounded-xl hover:shadow-lg hover:shadow-[#85456B]/30 transition-all"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
