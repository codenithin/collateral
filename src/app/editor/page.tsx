"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";
import { Collateral, CollateralType, COLLATERAL_TYPES } from "@/lib/types";
import { getCollateral, saveCollateral } from "@/lib/store";
import Preview from "@/components/preview";

function generateId() {
  return Math.random().toString(36).substring(2, 10) + Date.now().toString(36);
}

function newCollateral(type: CollateralType = "flyer"): Collateral {
  const now = new Date().toISOString();
  return {
    id: generateId(),
    title: "",
    type,
    headline: "",
    subheadline: "",
    content: "",
    ctaText: "",
    brandColor: "#4f46e5",
    createdAt: now,
    updatedAt: now,
  };
}

function EditorForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const editId = searchParams.get("id");
  const presetType = searchParams.get("type") as CollateralType | null;

  const [data, setData] = useState<Collateral>(() => {
    if (typeof window !== "undefined" && editId) {
      return getCollateral(editId) ?? newCollateral(presetType ?? "flyer");
    }
    return newCollateral(presetType ?? "flyer");
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (editId) {
      const existing = getCollateral(editId);
      if (existing) setData(existing);
    }
  }, [editId]);

  const update = useCallback(
    (fields: Partial<Collateral>) => {
      setData((prev) => ({ ...prev, ...fields }));
      setSaved(false);
    },
    []
  );

  function handleSave() {
    if (!data.title.trim()) {
      alert("Please enter a title");
      return;
    }
    saveCollateral(data);
    setSaved(true);
    if (!editId) {
      router.replace(`/editor?id=${data.id}`);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
          {editId ? "Edit Collateral" : "Create Collateral"}
        </h1>
        <div className="flex items-center gap-3">
          {saved && (
            <span className="text-sm text-green-600">Saved!</span>
          )}
          <button
            onClick={handleSave}
            className="rounded-lg bg-indigo-600 px-5 py-2 font-semibold text-white transition-colors hover:bg-indigo-700"
          >
            Save
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Form */}
        <div className="space-y-6">
          {/* Title */}
          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Title
            </label>
            <input
              type="text"
              value={data.title}
              onChange={(e) => update({ title: e.target.value })}
              placeholder="My Campaign Flyer"
              className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2 text-zinc-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>

          {/* Type */}
          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Type
            </label>
            <select
              value={data.type}
              onChange={(e) => update({ type: e.target.value as CollateralType })}
              className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2 text-zinc-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            >
              {COLLATERAL_TYPES.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          {/* Headline */}
          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Headline
            </label>
            <input
              type="text"
              value={data.headline}
              onChange={(e) => update({ headline: e.target.value })}
              placeholder="Big Bold Headline"
              className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2 text-zinc-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>

          {/* Subheadline */}
          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Subheadline
            </label>
            <input
              type="text"
              value={data.subheadline}
              onChange={(e) => update({ subheadline: e.target.value })}
              placeholder="Supporting text"
              className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2 text-zinc-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>

          {/* Body Content */}
          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Body Content
            </label>
            <textarea
              value={data.content}
              onChange={(e) => update({ content: e.target.value })}
              rows={5}
              placeholder="Write your marketing copy here..."
              className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2 text-zinc-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>

          {/* CTA */}
          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Call to Action
            </label>
            <input
              type="text"
              value={data.ctaText}
              onChange={(e) => update({ ctaText: e.target.value })}
              placeholder="Learn More"
              className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2 text-zinc-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>

          {/* Brand Color */}
          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Brand Color
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={data.brandColor}
                onChange={(e) => update({ brandColor: e.target.value })}
                className="h-10 w-14 cursor-pointer rounded border border-zinc-300 dark:border-zinc-700"
              />
              <input
                type="text"
                value={data.brandColor}
                onChange={(e) => update({ brandColor: e.target.value })}
                className="w-28 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
              />
            </div>
          </div>
        </div>

        {/* Preview */}
        <Preview data={data} />
      </div>
    </div>
  );
}

export default function EditorPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-zinc-500">Loading editor...</div>}>
      <EditorForm />
    </Suspense>
  );
}
