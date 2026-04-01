"use client";

import { useState } from "react";

const LANGUAGES = [
  { code: "en", label: "EN" },
  { code: "hi", label: "HI" },
  { code: "it", label: "IT" },
  { code: "kn", label: "KN" },
  { code: "ml", label: "ML" },
  { code: "ta", label: "TA" },
  { code: "te", label: "TE" },
];

interface MultiLangTabsProps {
  label: string;
  values: Record<string, string>;
  onChange: (values: Record<string, string>) => void;
  type?: "text" | "textarea";
  required?: boolean;
}

export default function MultiLangTabs({ label, values, onChange, type = "text", required = false }: MultiLangTabsProps) {
  const [activeTab, setActiveTab] = useState("en");

  const handleChange = (lang: string, value: string) => {
    onChange({ ...values, [lang]: value });
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="flex gap-1 mb-2">
        {LANGUAGES.map((lang) => (
          <button
            key={lang.code}
            type="button"
            onClick={() => setActiveTab(lang.code)}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
              activeTab === lang.code
                ? "bg-temple-red text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {lang.label}
            {lang.code === "en" && required && " *"}
          </button>
        ))}
      </div>
      {type === "textarea" ? (
        <textarea
          value={values[activeTab] || ""}
          onChange={(e) => handleChange(activeTab, e.target.value)}
          rows={4}
          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-temple-red/20 focus:border-temple-red/40 outline-none transition-all resize-none"
          placeholder={`${label} (${activeTab.toUpperCase()})`}
          required={required && activeTab === "en"}
        />
      ) : (
        <input
          type="text"
          value={values[activeTab] || ""}
          onChange={(e) => handleChange(activeTab, e.target.value)}
          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-temple-red/20 focus:border-temple-red/40 outline-none transition-all"
          placeholder={`${label} (${activeTab.toUpperCase()})`}
          required={required && activeTab === "en"}
        />
      )}
    </div>
  );
}
