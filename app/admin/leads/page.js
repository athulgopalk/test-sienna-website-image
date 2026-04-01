'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTrash, FaEye, FaTimes, FaEnvelope, FaPhone, FaUser, FaCalendar, FaCheckCircle } from 'react-icons/fa';
import AdminHeader from '@/components/admin/AdminHeader';
import { apiClient } from '@/lib/api-client';

const statusColors = {
  new: 'bg-blue-500/20 text-blue-400',
  contacted: 'bg-yellow-500/20 text-yellow-400',
  converted: 'bg-green-500/20 text-green-400',
  closed: 'bg-gray-500/20 text-gray-400',
};

const statusLabels = {
  new: 'New',
  contacted: 'Contacted',
  converted: 'Converted',
  closed: 'Closed',
};

export default function LeadsPage() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [selectedLead, setSelectedLead] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    fetchLeads();
  }, [page, limit, statusFilter]);

  const fetchLeads = async () => {
    try {
      const statusParam = statusFilter !== 'all' ? `&status=${statusFilter}` : '';
      const data = await apiClient.get(`/api/leads?page=${page}&limit=${limit}${statusParam}`);
      setLeads(data.data || []);
      setTotalPages(data.totalPages || 1);
      setTotal(data.total || 0);
    } catch (error) {
      console.error('Error fetching leads:', error);
    }
    setLoading(false);
  };

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await apiClient.put(`/api/leads/${id}`, { status: newStatus });
      fetchLeads();
      if (selectedLead && selectedLead._id === id) {
        setSelectedLead({ ...selectedLead, status: newStatus });
      }
    } catch (error) {
      alert(error.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this lead?')) return;
    try {
      await apiClient.delete(`/api/leads/${id}`);
      fetchLeads();
      if (selectedLead && selectedLead._id === id) {
        setSelectedLead(null);
      }
    } catch (error) {
      alert(error.message);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="flex-1">
      <AdminHeader title="Leads Management" />
      
      <div className="p-6">
        {/* Actions Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
              className="px-4 py-2 bg-[#2A2A45] border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#85456B] cursor-pointer"
            >
              <option value="all" className="bg-[#2A2A45] text-white">All Status</option>
              <option value="new" className="bg-[#2A2A45] text-white">New</option>
              <option value="contacted" className="bg-[#2A2A45] text-white">Contacted</option>
              <option value="converted" className="bg-[#2A2A45] text-white">Converted</option>
              <option value="closed" className="bg-[#2A2A45] text-white">Closed</option>
            </select>
            <select
              value={limit}
              onChange={(e) => { setLimit(Number(e.target.value)); setPage(1); }}
              className="px-4 py-2 bg-[#2A2A45] border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#85456B] cursor-pointer"
            >
              <option value="10" className="bg-[#2A2A45] text-white">10 per page</option>
              <option value="25" className="bg-[#2A2A45] text-white">25 per page</option>
              <option value="50" className="bg-[#2A2A45] text-white">50 per page</option>
            </select>
          </div>
          <p className="text-white/60">{total} total lead(s)</p>
        </div>

        {/* Leads Table */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-2 border-[#85456B] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : leads.length > 0 ? (
          <>
            <div className="bg-[#1A1A2E] rounded-2xl border border-white/10 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left px-6 py-4 text-sm font-medium text-white/60">Name</th>
                      <th className="text-left px-6 py-4 text-sm font-medium text-white/60">Contact</th>
                      <th className="text-left px-6 py-4 text-sm font-medium text-white/60">Service</th>
                      <th className="text-left px-6 py-4 text-sm font-medium text-white/60">Status</th>
                      <th className="text-left px-6 py-4 text-sm font-medium text-white/60">Date</th>
                      <th className="text-right px-6 py-4 text-sm font-medium text-white/60">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((lead, index) => (
                      <motion.tr
                        key={lead._id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="border-b border-white/5 hover:bg-white/5 transition-colors"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-[#85456B]/20 flex items-center justify-center">
                              <FaUser className="w-4 h-4 text-[#85456B]" />
                            </div>
                            <span className="text-white font-medium">{lead.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-sm text-white/80">
                              <FaEnvelope className="w-3 h-3 text-white/40" />
                              <span>{lead.email}</span>
                            </div>
                            {lead.phone && (
                              <div className="flex items-center gap-2 text-sm text-white/60">
                                <FaPhone className="w-3 h-3 text-white/40" />
                                <span>{lead.phone}</span>
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-white/70">{lead.serviceInterested || '-'}</span>
                        </td>
                        <td className="px-6 py-4">
                          <select
                            value={lead.status}
                            onChange={(e) => handleStatusUpdate(lead._id, e.target.value)}
                            className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[lead.status]} border-0 cursor-pointer bg-opacity-100`}
                            style={{ backgroundColor: 'transparent' }}
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="converted">Converted</option>
                            <option value="closed">Closed</option>
                          </select>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-white/60">{formatDate(lead.createdAt)}</span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => setSelectedLead(lead)}
                              className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                              title="View Details"
                            >
                              <FaEye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(lead._id)}
                              className="w-9 h-9 rounded-xl bg-red-500/10 flex items-center justify-center text-red-400 hover:bg-red-500/20 transition-colors"
                              title="Delete"
                            >
                              <FaTrash className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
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
          <div className="text-center py-20 bg-[#1A1A2E] rounded-2xl border border-white/10">
            <FaEnvelope className="w-12 h-12 text-white/20 mx-auto mb-4" />
            <p className="text-white/60">No leads yet</p>
          </div>
        )}
      </div>

      {/* Lead Detail Modal */}
      <AnimatePresence>
        {selectedLead && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedLead(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#1A1A2E] rounded-2xl p-6 w-full max-w-lg border border-white/10"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-display text-white">Lead Details</h2>
                <button onClick={() => setSelectedLead(null)} className="text-white/60 hover:text-white">
                  <FaTimes className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5">
                  <div className="w-14 h-14 rounded-xl bg-[#85456B]/20 flex items-center justify-center">
                    <FaUser className="w-6 h-6 text-[#85456B]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-white">{selectedLead.name}</h3>
                    <span className={`px-2 py-0.5 rounded-full text-xs ${statusColors[selectedLead.status]}`}>
                      {statusLabels[selectedLead.status]}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white/5">
                    <p className="text-xs text-white/40 mb-1">Email</p>
                    <p className="text-sm text-white">{selectedLead.email}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5">
                    <p className="text-xs text-white/40 mb-1">Phone</p>
                    <p className="text-sm text-white">{selectedLead.phone || '-'}</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/5">
                  <p className="text-xs text-white/40 mb-1">Service Interested</p>
                  <p className="text-sm text-white">{selectedLead.serviceInterested || '-'}</p>
                </div>

                <div className="p-4 rounded-xl bg-white/5">
                  <p className="text-xs text-white/40 mb-1">Message</p>
                  <p className="text-sm text-white whitespace-pre-wrap">{selectedLead.message || '-'}</p>
                </div>

                <div className="p-4 rounded-xl bg-white/5">
                  <p className="text-xs text-white/40 mb-1">Submitted On</p>
                  <p className="text-sm text-white">{formatDate(selectedLead.createdAt)}</p>
                </div>

                <div className="flex gap-3">
                  <a
                    href={`mailto:${selectedLead.email}`}
                    className="flex-1 py-3 bg-[#85456B]/20 text-[#85456B] rounded-xl hover:bg-[#85456B]/30 transition-colors flex items-center justify-center gap-2"
                  >
                    <FaEnvelope className="w-4 h-4" />
                    Send Email
                  </a>
                  {selectedLead.phone && (
                    <a
                      href={`tel:${selectedLead.phone}`}
                      className="flex-1 py-3 bg-green-500/20 text-green-400 rounded-xl hover:bg-green-500/30 transition-colors flex items-center justify-center gap-2"
                    >
                      <FaPhone className="w-4 h-4" />
                      Call
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
