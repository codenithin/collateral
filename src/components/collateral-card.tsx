"use client";

import Link from "next/link";
import { Collateral } from "@/lib/types";

const typeIcons: Record<string, string> = {
  flyer: "📄",
  "social-post": "📱",
  email: "✉️",
  banner: "🖼️",
  brochure: "📖",
};

export default function CollateralCard({
  collateral,
  onDelete,
}: {
  collateral: Collateral;
  onDelete: (id: string) => void;
}) {
  return (
    <div className="group relative flex flex-col rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-2xl">{typeIcons[collateral.type] ?? "📄"}</span>
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
          {collateral.type}
        </span>
      </div>
      <h3 className="mb-1 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
        {collateral.title}
      </h3>
      <p className="mb-4 line-clamp-2 text-sm text-zinc-500 dark:text-zinc-400">
        {collateral.headline}
      </p>
      <div className="mt-auto flex items-center gap-2 pt-4">
        <Link
          href={`/editor?id=${collateral.id}`}
          className="flex-1 rounded-lg border border-zinc-200 px-3 py-2 text-center text-sm font-medium transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800"
        >
          Edit
        </Link>
        <button
          onClick={() => onDelete(collateral.id)}
          className="rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 dark:border-red-900 dark:hover:bg-red-950"
        >
          Delete
        </button>
      </div>
      <p className="mt-3 text-xs text-zinc-400">
        Updated {new Date(collateral.updatedAt).toLocaleDateString()}
      </p>
    </div>
  );
}
