"use client";

import { Collateral, CollateralType } from "@/lib/types";

function FlyerPreview({ data }: { data: Collateral }) {
  return (
    <div
      className="flex aspect-[8.5/11] flex-col items-center justify-between rounded-lg p-10 text-white"
      style={{ backgroundColor: data.brandColor }}
    >
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">{data.headline || "Your Headline"}</h1>
        <p className="text-xl opacity-90">{data.subheadline || "Your subheadline goes here"}</p>
      </div>
      <div className="max-w-md text-center text-sm leading-relaxed opacity-80">
        {data.content || "Add your body content..."}
      </div>
      <button className="rounded-full bg-white px-8 py-3 font-bold" style={{ color: data.brandColor }}>
        {data.ctaText || "Learn More"}
      </button>
    </div>
  );
}

function SocialPostPreview({ data }: { data: Collateral }) {
  return (
    <div
      className="flex aspect-square flex-col items-center justify-center rounded-lg p-8 text-white"
      style={{ backgroundColor: data.brandColor }}
    >
      <h1 className="mb-4 text-center text-3xl font-bold">{data.headline || "Your Headline"}</h1>
      <p className="mb-6 text-center text-lg opacity-90">{data.subheadline || "Subheadline"}</p>
      <button className="rounded-full bg-white px-6 py-2 font-bold" style={{ color: data.brandColor }}>
        {data.ctaText || "Learn More"}
      </button>
    </div>
  );
}

function EmailPreview({ data }: { data: Collateral }) {
  return (
    <div className="mx-auto max-w-lg rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
      <div className="rounded-t-lg p-8 text-center text-white" style={{ backgroundColor: data.brandColor }}>
        <h1 className="text-3xl font-bold">{data.headline || "Email Subject"}</h1>
      </div>
      <div className="p-8">
        <p className="mb-4 text-lg font-medium text-zinc-700 dark:text-zinc-300">
          {data.subheadline || "Preview text"}
        </p>
        <p className="mb-6 whitespace-pre-wrap text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {data.content || "Email body content..."}
        </p>
        <a
          className="inline-block rounded-lg px-6 py-3 font-bold text-white"
          style={{ backgroundColor: data.brandColor }}
        >
          {data.ctaText || "Click Here"}
        </a>
      </div>
    </div>
  );
}

function BannerPreview({ data }: { data: Collateral }) {
  return (
    <div
      className="flex aspect-[3/1] items-center justify-between rounded-lg px-12 text-white"
      style={{ backgroundColor: data.brandColor }}
    >
      <div>
        <h1 className="text-3xl font-bold">{data.headline || "Banner Headline"}</h1>
        <p className="mt-2 text-lg opacity-90">{data.subheadline || "Subheadline"}</p>
      </div>
      <button className="rounded-full bg-white px-6 py-3 font-bold" style={{ color: data.brandColor }}>
        {data.ctaText || "CTA"}
      </button>
    </div>
  );
}

function BrochurePreview({ data }: { data: Collateral }) {
  return (
    <div className="grid aspect-[8.5/11] grid-cols-2 gap-0 overflow-hidden rounded-lg">
      <div className="flex flex-col justify-center p-8 text-white" style={{ backgroundColor: data.brandColor }}>
        <h1 className="mb-4 text-3xl font-bold">{data.headline || "Brochure Title"}</h1>
        <p className="text-lg opacity-90">{data.subheadline || "Subtitle"}</p>
      </div>
      <div className="flex flex-col justify-center bg-zinc-50 p-8 dark:bg-zinc-800">
        <p className="mb-6 whitespace-pre-wrap text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
          {data.content || "Brochure content goes here..."}
        </p>
        <button className="self-start rounded-lg px-6 py-2 font-bold text-white" style={{ backgroundColor: data.brandColor }}>
          {data.ctaText || "Contact Us"}
        </button>
      </div>
    </div>
  );
}

const previews: Record<CollateralType, React.ComponentType<{ data: Collateral }>> = {
  flyer: FlyerPreview,
  "social-post": SocialPostPreview,
  email: EmailPreview,
  banner: BannerPreview,
  brochure: BrochurePreview,
};

export default function Preview({ data }: { data: Collateral }) {
  const Component = previews[data.type];
  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 p-6 dark:border-zinc-700 dark:bg-zinc-800">
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500">Live Preview</h2>
      <Component data={data} />
    </div>
  );
}
