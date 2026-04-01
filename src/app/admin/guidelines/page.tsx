"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Guideline } from "@/lib/api/endpoints";
import { useGuidelines, useCreateGuideline, useUpdateGuideline, useDeleteGuideline, useReorderGuidelines } from "@/lib/query/hooks";
import PageHeader from "@/components/admin/PageHeader";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import MultiLangTabs from "@/components/admin/MultiLangTabs";
import LoadingSpinner from "@/components/admin/LoadingSpinner";
import EmptyState from "@/components/admin/EmptyState";
import { useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query/keys";

export default function GuidelinesPage() {
  const { data: guidelinesData, isLoading: loading } = useGuidelines();
  const guidelines = guidelinesData?.data ?? [];

  const createMutation = useCreateGuideline();
  const updateMutation = useUpdateGuideline();
  const deleteMutation = useDeleteGuideline();
  const reorderMutation = useReorderGuidelines();
  const queryClient = useQueryClient();

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Guideline | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const [title, setTitle] = useState<Record<string, string>>({ en: "" });
  const [description, setDescription] = useState<Record<string, string>>({ en: "" });
  const [sortOrder, setSortOrder] = useState("");

  const saving = createMutation.isPending || updateMutation.isPending;

  const resetForm = () => { setTitle({ en: "" }); setDescription({ en: "" }); setSortOrder(""); setEditing(null); setShowForm(false); };

  const openEdit = (g: Guideline) => {
    setEditing(g); setTitle(g.title as Record<string, string>); setDescription(g.description as Record<string, string>); setSortOrder(String(g.sortOrder)); setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.en) { toast.error("English title is required"); return; }
    const data = { title, description, sortOrder: Number(sortOrder) || guidelines.length + 1 };
    try {
      if (editing) { await updateMutation.mutateAsync({ id: editing.id, data }); toast.success("Guideline updated"); }
      else { await createMutation.mutateAsync(data); toast.success("Guideline created"); }
      resetForm();
    } catch { /* handled by interceptor */ }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try { await deleteMutation.mutateAsync(deleteId); toast.success("Guideline deleted"); setDeleteId(null); } catch { /* handled by interceptor */ }
  };

  const moveItem = async (index: number, direction: "up" | "down") => {
    const newList = [...guidelines];
    const swapIdx = direction === "up" ? index - 1 : index + 1;
    if (swapIdx < 0 || swapIdx >= newList.length) return;
    [newList[index], newList[swapIdx]] = [newList[swapIdx], newList[index]];
    // Optimistic update
    queryClient.setQueryData(queryKeys.guidelines.list(), { data: newList });
    try {
      await reorderMutation.mutateAsync(newList.map((g) => g.id));
    } catch {
      queryClient.invalidateQueries({ queryKey: queryKeys.guidelines.all });
    }
  };

  if (loading) return <LoadingSpinner className="py-32" />;

  return (
    <div>
      <PageHeader title="Temple Guidelines" action={
        <button onClick={() => { resetForm(); setShowForm(true); }} className="px-4 py-2 bg-temple-red text-white text-sm font-medium rounded-lg hover:bg-temple-red-dark transition-colors">Add New Guideline</button>
      } />

      {showForm && (
        <div className="bg-white rounded-xl border border-gray-100 p-6 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">{editing ? "Edit Guideline" : "Add New Guideline"}</h3>
          <form onSubmit={handleSubmit} className="space-y-5">
            <MultiLangTabs label="Title" values={title} onChange={setTitle} required />
            <MultiLangTabs label="Description" values={description} onChange={setDescription} type="textarea" required />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sort Order</label>
              <input type="number" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} className="w-32 px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-temple-red/20 outline-none" placeholder="Auto" />
            </div>
            <div className="flex gap-3">
              <button type="submit" disabled={saving} className="px-6 py-2 bg-temple-red text-white text-sm font-medium rounded-lg hover:bg-temple-red-dark disabled:opacity-50 transition-colors">{saving ? "Saving..." : editing ? "Update" : "Create"}</button>
              <button type="button" onClick={resetForm} className="px-6 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors">Cancel</button>
            </div>
          </form>
        </div>
      )}

      {guidelines.length === 0 ? (
        <EmptyState title="No guidelines yet" />
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          {guidelines.map((g, idx) => (
            <div key={g.id} className="flex items-center gap-4 px-6 py-4 border-b border-gray-50 last:border-0 hover:bg-gray-50/50">
              <div className="flex flex-col gap-1">
                <button onClick={() => moveItem(idx, "up")} disabled={idx === 0} className="text-gray-400 hover:text-gray-600 disabled:opacity-30">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" /></svg>
                </button>
                <button onClick={() => moveItem(idx, "down")} disabled={idx === guidelines.length - 1} className="text-gray-400 hover:text-gray-600 disabled:opacity-30">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
                </button>
              </div>
              <span className="text-sm font-medium text-gray-400 w-6">{idx + 1}</span>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 text-sm">{g.title.en}</p>
                <p className="text-xs text-gray-500 truncate">{g.description.en}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => openEdit(g)} className="text-blue-600 hover:text-blue-800 text-sm font-medium">Edit</button>
                <button onClick={() => setDeleteId(g.id)} className="text-red-600 hover:text-red-800 text-sm font-medium">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog isOpen={!!deleteId} title="Delete Guideline" message="Are you sure?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} loading={deleteMutation.isPending} />
    </div>
  );
}
