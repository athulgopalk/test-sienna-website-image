"use client";

import { useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import { Offering } from "@/lib/api/endpoints";
import { useOfferings, useCreateOffering, useUpdateOffering, useDeleteOffering } from "@/lib/query/hooks";
import PageHeader from "@/components/admin/PageHeader";
import DataTable from "@/components/admin/DataTable";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import Badge from "@/components/admin/Badge";
import MultiLangTabs from "@/components/admin/MultiLangTabs";
import ImageUploader from "@/components/admin/ImageUploader";

export default function OfferingsPage() {
  const { data: offeringsData, isLoading: loading } = useOfferings();
  const offerings = offeringsData?.data ?? [];

  const createMutation = useCreateOffering();
  const updateMutation = useUpdateOffering();
  const deleteMutation = useDeleteOffering();

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Offering | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  // Form state
  const [title, setTitle] = useState<Record<string, string>>({ en: "" });
  const [description, setDescription] = useState<Record<string, string>>({ en: "" });
  const [price, setPrice] = useState("");
  const [showOnHomePage, setShowOnHomePage] = useState(false);
  const [iconFile, setIconFile] = useState<File | null>(null);

  const saving = createMutation.isPending || updateMutation.isPending;

  const resetForm = () => {
    setTitle({ en: "" });
    setDescription({ en: "" });
    setPrice("");
    setShowOnHomePage(false);
    setIconFile(null);
    setEditing(null);
    setShowForm(false);
  };

  const openEdit = (o: Offering) => {
    setEditing(o);
    setTitle(o.title as Record<string, string>);
    setDescription(o.description as Record<string, string>);
    setPrice(String(o.price));
    setShowOnHomePage(o.showOnHomePage);
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.en) { toast.error("English title is required"); return; }

    if (showOnHomePage && !editing?.showOnHomePage) {
      const homeCount = offerings.filter((o) => o.showOnHomePage && o.id !== editing?.id).length;
      if (homeCount >= 6) {
        toast.error("Maximum 6 offerings can be shown on the home page. Please uncheck another offering first.");
        return;
      }
    }

    const formData = new FormData();
    formData.append("title", JSON.stringify(title));
    formData.append("description", JSON.stringify(description));
    formData.append("price", price);
    formData.append("showOnHomePage", String(showOnHomePage));
    if (iconFile) formData.append("icon", iconFile);

    try {
      if (editing) {
        await updateMutation.mutateAsync({ id: editing.id, data: formData });
        toast.success("Offering updated");
      } else {
        await createMutation.mutateAsync(formData);
        toast.success("Offering created");
      }
      resetForm();
    } catch { /* handled by interceptor */ }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteMutation.mutateAsync(deleteId);
      toast.success("Offering deleted");
      setDeleteId(null);
    } catch { /* handled by interceptor */ }
  };

  return (
    <div>
      <PageHeader
        title="Offerings"
        action={
          <button onClick={() => { resetForm(); setShowForm(true); }} className="px-4 py-2 bg-temple-red text-white text-sm font-medium rounded-lg hover:bg-temple-red-dark transition-colors">
            Add New Offering
          </button>
        }
      />

      {showForm && (
        <div className="bg-white rounded-xl border border-gray-100 p-6 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">{editing ? "Edit Offering" : "Add New Offering"}</h3>
          <form onSubmit={handleSubmit} className="space-y-5">
            <ImageUploader currentImage={editing?.icon} onFileSelect={setIconFile} label="Icon" />
            <MultiLangTabs label="Title" values={title} onChange={setTitle} required />
            <MultiLangTabs label="Description" values={description} onChange={setDescription} type="textarea" required />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Price (INR) <span className="text-red-500">*</span></label>
              <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-temple-red/20 focus:border-temple-red/40 outline-none" />
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={showOnHomePage} onChange={(e) => setShowOnHomePage(e.target.checked)} className="w-4 h-4 rounded border-gray-300 text-temple-red focus:ring-temple-red" />
              <span className="text-sm text-gray-700">Show on Home Page</span>
            </label>
            <div className="flex gap-3">
              <button type="submit" disabled={saving} className="px-6 py-2 bg-temple-red text-white text-sm font-medium rounded-lg hover:bg-temple-red-dark disabled:opacity-50 transition-colors">
                {saving ? "Saving..." : editing ? "Update" : "Create"}
              </button>
              <button type="button" onClick={resetForm} className="px-6 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <DataTable
        loading={loading}
        data={offerings}
        keyExtractor={(o) => o.id}
        emptyMessage="No offerings yet"
        columns={[
          {
            key: "icon",
            header: "Icon",
            render: (o) => o.icon ? (
              <div className="relative w-10 h-10 rounded-lg overflow-hidden">
                <Image src={o.icon} alt="" fill className="object-cover" unoptimized />
              </div>
            ) : <div className="w-10 h-10 bg-gray-100 rounded-lg" />,
          },
          { key: "title", header: "Title", render: (o) => <span className="font-medium text-gray-900">{o.title.en}</span> },
          { key: "price", header: "Price", render: (o) => <span className="text-gray-600">&#8377;{o.price}</span> },
          {
            key: "home",
            header: "Home Page",
            render: (o) => o.showOnHomePage ? <Badge variant="success">Yes</Badge> : <Badge>No</Badge>,
          },
          {
            key: "actions",
            header: "Actions",
            render: (o) => (
              <div className="flex gap-2">
                <button onClick={() => openEdit(o)} className="text-blue-600 hover:text-blue-800 text-sm font-medium">Edit</button>
                <button onClick={() => setDeleteId(o.id)} className="text-red-600 hover:text-red-800 text-sm font-medium">Delete</button>
              </div>
            ),
          },
        ]}
      />

      <ConfirmDialog
        isOpen={!!deleteId}
        title="Delete Offering"
        message="Are you sure you want to delete this offering?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
        loading={deleteMutation.isPending}
      />
    </div>
  );
}
