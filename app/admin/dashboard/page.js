'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBlog, FaImages, FaEye, FaChartLine, FaArrowUp, FaNewspaper, FaGlobe, FaUserPlus, FaUsers, FaRedo } from 'react-icons/fa';
import AdminHeader from '@/components/admin/AdminHeader';
import StatCard from '@/components/admin/StatCard';
import { apiClient } from '@/lib/api-client';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [topBlogs, setTopBlogs] = useState([]);
  const [topCountries, setTopCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const data = await apiClient.get('/api/dashboard');
      setStats(data.stats);
      setTopBlogs(data.topBlogs || []);
      setTopCountries(data.topCountries || []);
    } catch (error) {
      console.error('Dashboard error:', error);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#85456B] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex-1">
      <AdminHeader title="Dashboard" />
      
      <div className="p-6">
        {/* Stats Grid - Row 1 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <StatCard
            title="Total Visitors"
            value={stats?.totalVisitors || 0}
            icon={FaUsers}
            color="#4F46E5"
          />
          <StatCard
            title="Unique Visitors"
            value={stats?.uniqueVisitors || 0}
            icon={FaUserPlus}
            color="#10B981"
          />
          <StatCard
            title="Returning Visitors"
            value={stats?.returningVisitors || 0}
            icon={FaRedo}
            color="#F59E0B"
          />
          <StatCard
            title="Total Blog Views"
            value={stats?.totalBlogViews || 0}
            icon={FaEye}
            color="#EC4899"
          />
        </div>

        {/* Stats Grid - Row 2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Blogs"
            value={stats?.totalBlogs || 0}
            icon={FaBlog}
            color="#85456B"
          />
          <StatCard
            title="Gallery Images"
            value={stats?.totalGallery || 0}
            icon={FaImages}
            color="#6E3858"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Top Blogs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[#1A1A2E] rounded-2xl p-6 border border-white/10"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-display text-white">Top Blog Posts</h2>
              <FaNewspaper className="w-5 h-5 text-[#85456B]" />
            </div>
            
            {topBlogs.length > 0 ? (
              <div className="space-y-4">
                {topBlogs.map((blog, index) => (
                  <div key={blog._id} className="flex items-center gap-4 p-3 rounded-xl bg-white/5">
                    <div className="w-8 h-8 rounded-lg bg-[#85456B]/20 flex items-center justify-center text-[#85456B] font-bold">
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white truncate">{blog.title}</p>
                      <p className="text-xs text-white/50">{blog.views} views</p>
                    </div>
                    <FaArrowUp className="w-3 h-3 text-green-400" />
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-white/50 text-center py-8">No blog posts yet</p>
            )}
          </motion.div>

          {/* Top Countries */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="bg-[#1A1A2E] rounded-2xl p-6 border border-white/10"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-display text-white">Top Countries</h2>
              <FaGlobe className="w-5 h-5 text-[#10B981]" />
            </div>
            
            {topCountries.length > 0 ? (
              <div className="space-y-4">
                {topCountries.map((country, index) => (
                  <div key={country.country} className="flex items-center gap-4 p-3 rounded-xl bg-white/5">
                    <div className="w-8 h-8 rounded-lg bg-[#10B981]/20 flex items-center justify-center text-[#10B981] font-bold">
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white">{country.country || 'Unknown'}</p>
                      <p className="text-xs text-white/50">{country.count} visitors</p>
                    </div>
                    <div className="w-16 h-2 rounded-full bg-white/10 overflow-hidden">
                      <div 
                        className="h-full bg-[#10B981] rounded-full"
                        style={{ width: `${Math.min(100, (country.count / (topCountries[0]?.count || 1)) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-white/50 text-center py-8">No visitor data yet</p>
            )}
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-[#1A1A2E] rounded-2xl p-6 border border-white/10"
          >
            <h2 className="text-lg font-display text-white mb-6">Quick Actions</h2>
            
            <div className="grid grid-cols-2 gap-4">
              <a
                href="/admin/blogs"
                className="p-4 rounded-xl bg-white/5 hover:bg-[#85456B]/20 transition-colors group"
              >
                <FaBlog className="w-8 h-8 text-[#85456B] mb-3 group-hover:scale-110 transition-transform" />
                <p className="text-white font-medium">Add New Blog</p>
                <p className="text-xs text-white/50 mt-1">Create a new post</p>
              </a>
              <a
                href="/admin/gallery"
                className="p-4 rounded-xl bg-white/5 hover:bg-[#85456B]/20 transition-colors group"
              >
                <FaImages className="w-8 h-8 text-[#6E3858] mb-3 group-hover:scale-110 transition-transform" />
                <p className="text-white font-medium">Upload Images</p>
                <p className="text-xs text-white/50 mt-1">Add gallery images</p>
              </a>
            </div>

            <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-[#85456B]/10 to-[#6E3858]/10 border border-[#85456B]/20">
              <h3 className="text-white font-medium mb-2">Pro Tip</h3>
              <p className="text-sm text-white/60">
                Keep your gallery fresh with new images regularly. High-quality visuals drive more engagement!
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
