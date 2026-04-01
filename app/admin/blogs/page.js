'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaTrash, FaEdit, FaTimes, FaSpinner, FaEye, FaSave, FaCalendar } from 'react-icons/fa';
import AdminHeader from '@/components/admin/AdminHeader';
import { apiClient } from '@/lib/api-client';

export default function BlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
  const emptyBlog = {
    title: '',
    metaTitle: '',
    metaDescription: '',
    keywords: '',
    category: '',
    authorName: 'Sienna Leily Team',
    authorDesignation: '',
    content: '',
    thumbnail: null,
  };

  const [formData, setFormData] = useState(emptyBlog);
  const [thumbnailFile, setThumbnailFile] = useState(null);

  useEffect(() => {
    fetchBlogs();
  }, [page]);

  const fetchBlogs = async () => {
    try {
      const data = await apiClient.get(`/api/blogs?page=${page}&limit=10`);
      setBlogs(data.data || []);
      setTotalPages(data.totalPages || 1);
    } catch (error) {
      console.error('Error fetching blogs:', error);
    }
    setLoading(false);
  };

  const openCreateModal = () => {
    setFormData(emptyBlog);
    setThumbnailFile(null);
    setEditingBlog(null);
    setShowModal(true);
  };

  const openEditModal = async (blog) => {
    try {
      const data = await apiClient.get(`/api/blogs/id/${blog._id}`);
      setFormData({
        title: data.title || '',
        metaTitle: data.metaTitle || '',
        metaDescription: data.metaDescription || '',
        keywords: data.keywords || '',
        category: data.category || '',
        authorName: data.authorName || 'Sienna Leily Team',
        authorDesignation: data.authorDesignation || '',
        content: data.content || '',
        thumbnail: data.thumbnail,
      });
      setEditingBlog(data);
      setThumbnailFile(null);
      setShowModal(true);
    } catch (error) {
      alert(error.message);
    }
  };

  const handleSubmit = async () => {
    if (!formData.title || !formData.metaTitle || !formData.metaDescription || !formData.keywords || !formData.content) {
      alert('Please fill in all required fields');
      return;
    }

    if (!editingBlog && !thumbnailFile) {
      alert('Please upload a thumbnail image');
      return;
    }

    setSaving(true);
    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('metaTitle', formData.metaTitle);
      data.append('metaDescription', formData.metaDescription);
      data.append('keywords', formData.keywords);
      data.append('category', formData.category);
      data.append('authorName', formData.authorName);
      data.append('authorDesignation', formData.authorDesignation);
      data.append('content', formData.content);
      if (thumbnailFile) {
        data.append('thumbnail', thumbnailFile);
      }

      if (editingBlog) {
        await apiClient.put(`/api/blogs/${editingBlog._id}`, data, true);
      } else {
        await apiClient.post('/api/blogs', data, true);
      }

      setShowModal(false);
      fetchBlogs();
    } catch (error) {
      alert(error.message);
    }
    setSaving(false);
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this blog post?')) return;
    try {
      await apiClient.delete(`/api/blogs/${id}`);
      fetchBlogs();
    } catch (error) {
      alert(error.message);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="flex-1">
      <AdminHeader title="Blog Management" />
      
      <div className="p-6">
        {/* Actions Bar */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-white/60">{blogs.length} blog post(s)</p>
          <button
            onClick={openCreateModal}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#85456B] to-[#6E3858] text-white rounded-xl hover:shadow-lg hover:shadow-[#85456B]/30 transition-all"
          >
            <FaPlus className="w-4 h-4" />
            New Blog Post
          </button>
        </div>

        {/* Blog List */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-2 border-[#85456B] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : blogs.length > 0 ? (
          <div className="space-y-4">
            {blogs.map((blog) => (
              <motion.div
                key={blog._id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[#1A1A2E] rounded-xl p-4 border border-white/10 flex gap-4"
              >
                {/* Thumbnail */}
                <div className="w-32 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-white/5">
                  <img
                    src={apiClient.getImageUrl(blog.thumbnail)}
                    alt={blog.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-medium truncate mb-1">{blog.title}</h3>
                  <p className="text-sm text-white/50 line-clamp-2 mb-2">{blog.metaDescription}</p>
                  <div className="flex items-center gap-4 text-xs text-white/40">
                    <span className="flex items-center gap-1">
                      <FaCalendar className="w-3 h-3" />
                      {formatDate(blog.publishedDate)}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaEye className="w-3 h-3" />
                      {blog.views} views
                    </span>
                    {blog.category && (
                      <span className="px-2 py-0.5 rounded-full bg-[#85456B]/20 text-[#85456B]">
                        {blog.category}
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={() => openEditModal(blog)}
                    className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    <FaEdit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(blog._id)}
                    className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center text-red-400 hover:bg-red-500/20 transition-colors"
                  >
                    <FaTrash className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}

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
          </div>
        ) : (
          <div className="text-center py-20">
            <FaEdit className="w-12 h-12 text-white/20 mx-auto mb-4" />
            <p className="text-white/60">No blog posts yet. Create one!</p>
          </div>
        )}
      </div>

      {/* Blog Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#1A1A2E] rounded-2xl p-6 w-full max-w-3xl border border-white/10 my-8 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-display text-white">
                  {editingBlog ? 'Edit Blog Post' : 'Create Blog Post'}
                </h2>
                <button onClick={() => setShowModal(false)} className="text-white/60 hover:text-white">
                  <FaTimes className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                {/* Thumbnail */}
                <div>
                  <label className="block text-sm text-white/70 mb-2">Thumbnail Image *</label>
                  <div className="flex items-center gap-4">
                    {(thumbnailFile || formData.thumbnail) && (
                      <img
                        src={thumbnailFile ? URL.createObjectURL(thumbnailFile) : apiClient.getImageUrl(formData.thumbnail)}
                        alt="Thumbnail preview"
                        className="w-32 h-20 object-cover rounded-lg"
                      />
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setThumbnailFile(e.target.files[0])}
                      className="flex-1 text-white/60 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-[#85456B] file:text-white file:cursor-pointer"
                    />
                  </div>
                </div>

                {/* Title */}
                <div>
                  <label className="block text-sm text-white/70 mb-2">Title *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    placeholder="Blog post title"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#85456B]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Meta Title */}
                  <div>
                    <label className="block text-sm text-white/70 mb-2">Meta Title *</label>
                    <input
                      type="text"
                      value={formData.metaTitle}
                      onChange={(e) => setFormData({...formData, metaTitle: e.target.value})}
                      placeholder="SEO title"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#85456B]"
                    />
                  </div>

                  {/* Category */}
                  <div>
                    <label className="block text-sm text-white/70 mb-2">Category</label>
                    <input
                      type="text"
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                      placeholder="e.g. Trends, Tips"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#85456B]"
                    />
                  </div>
                </div>

                {/* Meta Description */}
                <div>
                  <label className="block text-sm text-white/70 mb-2">Meta Description *</label>
                  <textarea
                    value={formData.metaDescription}
                    onChange={(e) => setFormData({...formData, metaDescription: e.target.value})}
                    placeholder="Brief description for SEO"
                    rows={2}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#85456B] resize-none"
                  />
                </div>

                {/* Keywords */}
                <div>
                  <label className="block text-sm text-white/70 mb-2">Keywords * (comma separated)</label>
                  <input
                    type="text"
                    value={formData.keywords}
                    onChange={(e) => setFormData({...formData, keywords: e.target.value})}
                    placeholder="spa, beauty, dubai, wellness"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#85456B]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Author Name */}
                  <div>
                    <label className="block text-sm text-white/70 mb-2">Author Name</label>
                    <input
                      type="text"
                      value={formData.authorName}
                      onChange={(e) => setFormData({...formData, authorName: e.target.value})}
                      placeholder="Author name"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#85456B]"
                    />
                  </div>

                  {/* Author Designation */}
                  <div>
                    <label className="block text-sm text-white/70 mb-2">Author Designation</label>
                    <input
                      type="text"
                      value={formData.authorDesignation}
                      onChange={(e) => setFormData({...formData, authorDesignation: e.target.value})}
                      placeholder="e.g. Beauty Expert"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#85456B]"
                    />
                  </div>
                </div>

                {/* Content */}
                <div>
                  <label className="block text-sm text-white/70 mb-2">Content * (HTML supported)</label>
                  <textarea
                    value={formData.content}
                    onChange={(e) => setFormData({...formData, content: e.target.value})}
                    placeholder="Write your blog content here. HTML tags are supported."
                    rows={10}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#85456B] resize-none font-mono text-sm"
                  />
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={saving}
                  className="w-full py-3 bg-gradient-to-r from-[#85456B] to-[#6E3858] text-white rounded-xl hover:shadow-lg hover:shadow-[#85456B]/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {saving ? (
                    <><FaSpinner className="w-4 h-4 animate-spin" /> Saving...</>
                  ) : (
                    <><FaSave className="w-4 h-4" /> {editingBlog ? 'Update Blog' : 'Create Blog'}</>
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
