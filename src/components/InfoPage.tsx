import type { ReactNode } from "react";

/** Simple reading layout for the About, Contact and Privacy pages. */
export default function InfoPage({ title, intro, updated, children }: { title: string; intro?: string; updated?: string; children: ReactNode }) {
  return (
    <div className="bg-slate-50 min-h-screen py-10 sm:py-16">
      <article className="max-w-3xl mx-auto px-4 sm:px-6">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">{title}</h1>
        {intro && <p className="mt-3 text-lg text-slate-600">{intro}</p>}
        {updated && <p className="mt-2 text-sm text-slate-500">Last updated: {updated}</p>}
        <div className="mt-8 space-y-6 text-slate-700 leading-relaxed [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-slate-900 [&_h2]:mt-10 [&_h2]:mb-2 [&_a]:text-indigo-600 [&_a]:underline [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1">
          {children}
        </div>
      </article>
    </div>
  );
}
