"use client";

import { useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import { Festival } from "@/lib/api/endpoints";
import { useFestivals, useCreateFestival, useUpdateFestival, useDeleteFestival } from "@/lib/query/hooks";
import PageHeader from "@/components/admin/PageHeader";
import DataTable from "@/components/admin/DataTable";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import Badge from "@/components/admin/Badge";
import MultiLangTabs from "@/components/admin/MultiLangTabs";
import ImageUploader from "@/components/admin/ImageUploader";

export default function FestivalsPage() {
  const { data: festivalsData, isLoading: loading } = useFestivals();
  const festivals = festivalsData?.data ?? [];

  const createMutation = useCreateFestival();
  const updateMutation = useUpdateFestival();
  const deleteMutation = useDeleteFestival();

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Festival | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const [title, setTitle] = useState<Record<string, string>>({ en: "" });
  const [description, setDescription] = useState<Record<string, string>>({ en: "" });
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [showOnHomePage, setShowOnHomePage] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const saving = createMutation.isPending || updateMutation.isPending;

  const resetForm = () => { setTitle({ en: "" }); setDescription({ en: "" }); setStartDate(""); setEndDate(""); setShowOnHomePage(false); setImageFile(null); setEditing(null); setShowForm(false); };

  const openEdit = (f: Festival) => {
    setEditing(f); setTitle(f.title as Record<string, string>); setDescription(f.description as Record<string, string>);
    setStartDate(f.startDate); setEndDate(f.endDate || ""); setShowOnHomePage(f.showOnHomePage); setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.en) { toast.error("English title is required"); return; }
    if (startDate && endDate && new Date(endDate) < new Date(startDate)) { toast.error("End date cannot be before start date"); return; }
    if (showOnHomePage && !editing?.showOnHomePage) {
      const homeCount = festivals.filter((f) => f.showOnHomePage && f.id !== editing?.id).length;
      if (homeCount >= 3) { toast.error("Maximum 3 festivals on home page."); return; }
    }
    const formData = new FormData();
    formData.append("title", JSON.stringify(title));
    formData.append("description", JSON.stringify(description));
    formData.append("startDate", startDate || "");
    formData.append("endDate", endDate || "");
    formData.append("showOnHomePage", String(showOnHomePage));
    if (imageFile) formData.append("image", imageFile);
    try {
      if (editing) { await updateMutation.mutateAsync({ id: editing.id, data: formData }); toast.success("Festival updated"); }
      else { await createMutation.mutateAsync(formData); toast.success("Festival created"); }
      resetForm();
    } catch { /* handled by interceptor */ }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try { await deleteMutation.mutateAsync(deleteId); toast.success("Festival deleted"); setDeleteId(null); } catch { /* handled by interceptor */ }
  };

  const getStatus = (f: Festival) => {
    const now = new Date();
    const end = f.endDate ? new Date(f.endDate) : new Date(f.startDate);
    return end >= now ? "upcoming" : "past";
  };

  return (
    <div>
      <PageHeader title="Festivals & Announcements" action={
        <button onClick={() => { resetForm(); setShowForm(true); }} className="px-4 py-2 bg-temple-red text-white text-sm font-medium rounded-lg hover:bg-temple-red-dark transition-colors">Add New Festival</button>
      } />

      {showForm && (
        <div className="bg-white rounded-xl border border-gray-100 p-6 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">{editing ? "Edit Festival" : "Add New Festival"}</h3>
          <form onSubmit={handleSubmit} className="space-y-5">
            <ImageUploader currentImage={editing?.image} onFileSelect={setImageFile} label="Festival Image" />
            <MultiLangTabs label="Title" values={title} onChange={setTitle} required />
            <MultiLangTabs label="Description" values={description} onChange={setDescription} type="textarea" required />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-temple-red/20" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-temple-red/20" />
              </div>
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={showOnHomePage} onChange={(e) => setShowOnHomePage(e.target.checked)} className="w-4 h-4 rounded border-gray-300 text-temple-red focus:ring-temple-red" />
              <span className="text-sm text-gray-700">Show on Home Page</span>
            </label>
            <div className="flex gap-3">
              <button type="submit" disabled={saving} className="px-6 py-2 bg-temple-red text-white text-sm font-medium rounded-lg disabled:opacity-50">{saving ? "Saving..." : editing ? "Update" : "Create"}</button>
              <button type="button" onClick={resetForm} className="px-6 py-2 bg-gray-100 text-gray-700 text-sm rounded-lg">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <DataTable loading={loading} data={festivals} keyExtractor={(f) => f.id} emptyMessage="No festivals yet"
        columns={[
          { key: "image", header: "Image", render: (f) => f.image ? <div className="relative w-12 h-8 rounded overflow-hidden"><Image src={f.image} alt="" fill className="object-cover" unoptimized /></div> : <div className="w-12 h-8 bg-gray-100 rounded" /> },
          { key: "title", header: "Title", render: (f) => <span className="font-medium text-gray-900">{f.title.en}</span> },
          { key: "date", header: "Date", render: (f) => <span className="text-gray-600 text-xs">{f.startDate}{f.endDate ? ` - ${f.endDate}` : ""}</span> },
          { key: "status", header: "Status", render: (f) => getStatus(f) === "upcoming" ? <Badge variant="success">Upcoming</Badge> : <Badge>Past</Badge> },
          { key: "actions", header: "Actions", render: (f) => (
            <div className="flex gap-2">
              <button onClick={() => openEdit(f)} className="text-blue-600 text-sm font-medium">Edit</button>
              <button onClick={() => setDeleteId(f.id)} className="text-red-600 text-sm font-medium">Delete</button>
            </div>
          )},
        ]}
      />

      <ConfirmDialog isOpen={!!deleteId} title="Delete Festival" message="Are you sure?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} loading={deleteMutation.isPending} />
    </div>
  );
}
