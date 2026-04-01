"use client";

import { useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import { Ceremony } from "@/lib/api/endpoints";
import { useCeremonies, useCreateCeremony, useUpdateCeremony, useDeleteCeremony } from "@/lib/query/hooks";
import PageHeader from "@/components/admin/PageHeader";
import DataTable from "@/components/admin/DataTable";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import Badge from "@/components/admin/Badge";
import MultiLangTabs from "@/components/admin/MultiLangTabs";
import ImageUploader from "@/components/admin/ImageUploader";

export default function CeremoniesPage() {
  const { data: ceremoniesData, isLoading: loading } = useCeremonies();
  const ceremonies = ceremoniesData?.data ?? [];

  const createMutation = useCreateCeremony();
  const updateMutation = useUpdateCeremony();
  const deleteMutation = useDeleteCeremony();

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Ceremony | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const [title, setTitle] = useState<Record<string, string>>({ en: "" });
  const [description, setDescription] = useState<Record<string, string>>({ en: "" });
  const [showOnHomePage, setShowOnHomePage] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const saving = createMutation.isPending || updateMutation.isPending;

  const resetForm = () => { setTitle({ en: "" }); setDescription({ en: "" }); setShowOnHomePage(false); setImageFile(null); setEditing(null); setShowForm(false); };

  const openEdit = (c: Ceremony) => {
    setEditing(c); setTitle(c.title as Record<string, string>); setDescription(c.description as Record<string, string>); setShowOnHomePage(c.showOnHomePage); setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.en) { toast.error("English title is required"); return; }
    if (showOnHomePage && !editing?.showOnHomePage) {
      const homeCount = ceremonies.filter((c) => c.showOnHomePage && c.id !== editing?.id).length;
      if (homeCount >= 3) { toast.error("Maximum 3 ceremonies can be shown on the home page."); return; }
    }
    const formData = new FormData();
    formData.append("title", JSON.stringify(title));
    formData.append("description", JSON.stringify(description));
    formData.append("showOnHomePage", String(showOnHomePage));
    if (imageFile) formData.append("image", imageFile);
    try {
      if (editing) { await updateMutation.mutateAsync({ id: editing.id, data: formData }); toast.success("Ceremony updated"); }
      else { await createMutation.mutateAsync(formData); toast.success("Ceremony created"); }
      resetForm();
    } catch { /* handled by interceptor */ }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try { await deleteMutation.mutateAsync(deleteId); toast.success("Ceremony deleted"); setDeleteId(null); } catch { /* handled by interceptor */ }
  };

  return (
    <div>
      <PageHeader title="Ceremonies & Rituals" action={
        <button onClick={() => { resetForm(); setShowForm(true); }} className="px-4 py-2 bg-temple-red text-white text-sm font-medium rounded-lg hover:bg-temple-red-dark transition-colors">Add New Ceremony</button>
      } />

      {showForm && (
        <div className="bg-white rounded-xl border border-gray-100 p-6 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">{editing ? "Edit Ceremony" : "Add New Ceremony"}</h3>
          <form onSubmit={handleSubmit} className="space-y-5">
            <ImageUploader currentImage={editing?.image} onFileSelect={setImageFile} label="Ceremony Image" />
            <MultiLangTabs label="Title" values={title} onChange={setTitle} required />
            <MultiLangTabs label="Description" values={description} onChange={setDescription} type="textarea" required />
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={showOnHomePage} onChange={(e) => setShowOnHomePage(e.target.checked)} className="w-4 h-4 rounded border-gray-300 text-temple-red focus:ring-temple-red" />
              <span className="text-sm text-gray-700">Show on Home Page</span>
            </label>
            <div className="flex gap-3">
              <button type="submit" disabled={saving} className="px-6 py-2 bg-temple-red text-white text-sm font-medium rounded-lg hover:bg-temple-red-dark disabled:opacity-50 transition-colors">{saving ? "Saving..." : editing ? "Update" : "Create"}</button>
              <button type="button" onClick={resetForm} className="px-6 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <DataTable loading={loading} data={ceremonies} keyExtractor={(c) => c.id} emptyMessage="No ceremonies yet"
        columns={[
          { key: "image", header: "Image", render: (c) => c.image ? <div className="relative w-12 h-8 rounded overflow-hidden"><Image src={c.image} alt="" fill className="object-cover" unoptimized /></div> : <div className="w-12 h-8 bg-gray-100 rounded" /> },
          { key: "title", header: "Title", render: (c) => <span className="font-medium text-gray-900">{c.title.en}</span> },
          { key: "home", header: "Home Page", render: (c) => c.showOnHomePage ? <Badge variant="success">Yes</Badge> : <Badge>No</Badge> },
          { key: "actions", header: "Actions", render: (c) => (
            <div className="flex gap-2">
              <button onClick={() => openEdit(c)} className="text-blue-600 hover:text-blue-800 text-sm font-medium">Edit</button>
              <button onClick={() => setDeleteId(c.id)} className="text-red-600 hover:text-red-800 text-sm font-medium">Delete</button>
            </div>
          )},
        ]}
      />

      <ConfirmDialog isOpen={!!deleteId} title="Delete Ceremony" message="Are you sure?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} loading={deleteMutation.isPending} />
    </div>
  );
}
