"use client";

import React, { useState } from "react";
import { useLeads, useMarkLeadRead, useDeleteLead } from "@/lib/query/hooks";
import PageHeader from "@/components/admin/PageHeader";
import Badge from "@/components/admin/Badge";
import LoadingSpinner from "@/components/admin/LoadingSpinner";
import EmptyState from "@/components/admin/EmptyState";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import toast from "react-hot-toast";

export default function LeadsPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const limit = 20;

  const { data: leadsData, isLoading: loading } = useLeads({ page, limit, search: search || undefined });
  const leads = leadsData?.data ?? [];
  const total = leadsData?.total ?? 0;

  const markReadMutation = useMarkLeadRead();
  const deleteMutation = useDeleteLead();

  const handleMarkRead = async (id: string) => {
    try { await markReadMutation.mutateAsync(id); } catch { /* handled by interceptor */ }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try { await deleteMutation.mutateAsync(deleteId); toast.success("Lead deleted"); setDeleteId(null); } catch { /* handled by interceptor */ }
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <div>
      <PageHeader title="Leads (Contact Submissions)" />

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          placeholder="Search by name or email..."
          className="w-full max-w-md px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-temple-red/20"
        />
      </div>

      {loading ? (
        <LoadingSpinner className="py-16" />
      ) : leads.length === 0 ? (
        <EmptyState title="No leads found" />
      ) : (
        <>
          <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Email</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Phone</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {leads.map((lead) => (
                    <React.Fragment key={lead.id}>
                      <tr className="hover:bg-gray-50/50 cursor-pointer" onClick={() => setExpandedId(expandedId === lead.id ? null : lead.id)}>
                        <td className="px-6 py-4 text-gray-500 whitespace-nowrap">{new Date(lead.createdAt).toLocaleDateString()}</td>
                        <td className="px-6 py-4 font-medium text-gray-900">{lead.name}</td>
                        <td className="px-6 py-4 text-gray-600">{lead.email}</td>
                        <td className="px-6 py-4 text-gray-600">{lead.phone}</td>
                        <td className="px-6 py-4">{lead.isRead ? <Badge>Read</Badge> : <Badge variant="info">New</Badge>}</td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                            {!lead.isRead && <button onClick={() => handleMarkRead(lead.id)} className="text-blue-600 text-xs font-medium">Mark Read</button>}
                            <button onClick={() => setDeleteId(lead.id)} className="text-red-600 text-xs font-medium">Delete</button>
                          </div>
                        </td>
                      </tr>
                      {expandedId === lead.id && (
                        <tr>
                          <td colSpan={6} className="px-6 py-4 bg-gray-50">
                            <p className="text-sm text-gray-700 whitespace-pre-wrap">{lead.message}</p>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-4">
              <p className="text-sm text-gray-500">Showing {(page - 1) * limit + 1}-{Math.min(page * limit, total)} of {total}</p>
              <div className="flex gap-2">
                <button onClick={() => setPage(page - 1)} disabled={page === 1} className="px-3 py-1 text-sm border border-gray-200 rounded-lg disabled:opacity-50">Previous</button>
                <button onClick={() => setPage(page + 1)} disabled={page >= totalPages} className="px-3 py-1 text-sm border border-gray-200 rounded-lg disabled:opacity-50">Next</button>
              </div>
            </div>
          )}
        </>
      )}

      <ConfirmDialog isOpen={!!deleteId} title="Delete Lead" message="Are you sure?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} loading={deleteMutation.isPending} />
    </div>
  );
}
