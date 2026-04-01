'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaTrash, FaEdit, FaTimes, FaSpinner, FaTags } from 'react-icons/fa';
import AdminHeader from '@/components/admin/AdminHeader';
import { apiClient } from '@/lib/api-client';

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState({ name: '', type: 'gallery' });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const data = await apiClient.get('/api/categories');
      setCategories(data.data || []);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
    setLoading(false);
  };

  const openCreateModal = () => {
    setFormData({ name: '', type: 'gallery' });
    setEditingCategory(null);
    setShowModal(true);
  };

  const openEditModal = (category) => {
    setFormData({ name: category.name, type: category.type });
    setEditingCategory(category);
    setShowModal(true);
  };

  const handleSubmit = async () => {
    if (!formData.name.trim()) {
      alert('Please enter a category name');
      return;
    }

    setSaving(true);
    try {
      if (editingCategory) {
        await apiClient.put(`/api/categories/${editingCategory._id}`, formData);
      } else {
        await apiClient.post('/api/categories', formData);
      }
      setShowModal(false);
      fetchCategories();
    } catch (error) {
      alert(error.message);
    }
    setSaving(false);
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this category?')) return;
    try {
      await apiClient.delete(`/api/categories/${id}`);
      fetchCategories();
    } catch (error) {
      alert(error.message);
    }
  };

  const galleryCategories = categories.filter(c => c.type === 'gallery');
  const blogCategories = categories.filter(c => c.type === 'blog');

  const CategoryList = ({ items, title }) => (
    <div className="bg-[#1A1A2E] rounded-2xl p-6 border border-white/10">
      <h2 className="text-lg font-display text-white mb-4">{title}</h2>
      {items.length > 0 ? (
        <div className="space-y-2">
          {items.map((category) => (
            <motion.div
              key={category._id}
              layout
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#85456B]/20 flex items-center justify-center">
                  <FaTags className="w-3 h-3 text-[#85456B]" />
                </div>
                <div>
                  <p className="text-white font-medium">{category.name}</p>
                  <p className="text-xs text-white/40">/{category.slug}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => openEditModal(category)}
                  className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors"
                >
                  <FaEdit className="w-3 h-3" />
                </button>
                <button
                  onClick={() => handleDelete(category._id)}
                  className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center text-red-400 hover:bg-red-500/30 transition-colors"
                >
                  <FaTrash className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <p className="text-white/40 text-center py-4">No categories yet</p>
      )}
    </div>
  );

  return (
    <div className="flex-1">
      <AdminHeader title="Category Management" />
      
      <div className="p-6">
        {/* Actions Bar */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-white/60">{categories.length} total categories</p>
          <button
            onClick={openCreateModal}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#85456B] to-[#6E3858] text-white rounded-xl hover:shadow-lg hover:shadow-[#85456B]/30 transition-all"
          >
            <FaPlus className="w-4 h-4" />
            Add Category
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-2 border-[#85456B] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <CategoryList items={galleryCategories} title="Gallery Categories" />
            <CategoryList items={blogCategories} title="Blog Categories" />
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#1A1A2E] rounded-2xl p-6 w-full max-w-md border border-white/10"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-display text-white">
                  {editingCategory ? 'Edit Category' : 'Add Category'}
                </h2>
                <button onClick={() => setShowModal(false)} className="text-white/60 hover:text-white">
                  <FaTimes className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-white/70 mb-2">Category Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Enter category name"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#85456B]"
                  />
                </div>

                <div>
                  <label className="block text-sm text-white/70 mb-2">Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#85456B]"
                  >
                    <option value="gallery">Gallery</option>
                    <option value="blog">Blog</option>
                  </select>
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={saving}
                  className="w-full py-3 bg-gradient-to-r from-[#85456B] to-[#6E3858] text-white rounded-xl hover:shadow-lg hover:shadow-[#85456B]/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {saving ? (
                    <><FaSpinner className="w-4 h-4 animate-spin" /> Saving...</>
                  ) : (
                    editingCategory ? 'Update Category' : 'Create Category'
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
