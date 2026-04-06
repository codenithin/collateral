"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getCollaterals } from "@/lib/store";
import { COLLATERAL_TYPES } from "@/lib/types";

export default function Home() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(getCollaterals().length);
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      {/* Hero */}
      <section className="mb-20 text-center">
        <h1 className="mb-4 text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Create stunning marketing collaterals
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
          Design flyers, social posts, emails, banners, and brochures with a
          live preview editor. No design skills required.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            href="/editor"
            className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-indigo-700"
          >
            Start Creating
          </Link>
          <Link
            href="/collaterals"
            className="rounded-lg border border-zinc-300 px-6 py-3 font-semibold text-zinc-700 transition-colors hover:bg-white dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
          >
            View Library ({count})
          </Link>
        </div>
      </section>

      {/* Collateral Types */}
      <section>
        <h2 className="mb-8 text-center text-2xl font-bold text-zinc-900 dark:text-zinc-100">
          What would you like to create?
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COLLATERAL_TYPES.map((type) => (
            <Link
              key={type.value}
              href={`/editor?type=${type.value}`}
              className="flex flex-col rounded-xl border border-zinc-200 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
            >
              <span className="mb-3 text-3xl">
                {type.value === "flyer" && "📄"}
                {type.value === "social-post" && "📱"}
                {type.value === "email" && "✉️"}
                {type.value === "banner" && "🖼️"}
                {type.value === "brochure" && "📖"}
              </span>
              <h3 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                {type.label}
              </h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                {type.description}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
