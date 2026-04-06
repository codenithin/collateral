"use client";

import { useEffect, useState } from "react";
import { Collateral } from "@/lib/types";
import { deleteCollateral, getCollaterals } from "@/lib/store";
import CollateralCard from "@/components/collateral-card";
import Link from "next/link";

export default function CollateralsPage() {
  const [collaterals, setCollaterals] = useState<Collateral[]>([]);

  useEffect(() => {
    setCollaterals(getCollaterals());
  }, []);

  function handleDelete(id: string) {
    if (!confirm("Delete this collateral?")) return;
    deleteCollateral(id);
    setCollaterals(getCollaterals());
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
          My Collaterals
        </h1>
        <Link
          href="/editor"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
        >
          + Create New
        </Link>
      </div>

      {collaterals.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-zinc-300 py-20 dark:border-zinc-700">
          <p className="mb-4 text-lg text-zinc-500">No collaterals yet</p>
          <Link
            href="/editor"
            className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
          >
            Create your first one
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collaterals.map((c) => (
            <CollateralCard key={c.id} collateral={c} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}
