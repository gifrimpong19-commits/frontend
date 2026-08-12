import Link from "next/link";
import type { Vendor } from "@/data";

export default function VendorCard({ vendor }: { vendor: Vendor }) {
  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-600">{vendor.region}</p>
          <h3 className="mt-3 text-xl font-semibold text-slate-950">{vendor.name}</h3>
          <p className="mt-2 text-sm text-slate-600">{vendor.category}</p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${vendor.status === "open" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
          {vendor.status === "open" ? "Open" : "Closed"}
        </span>
      </div>
      <p className="mt-4 text-sm text-slate-600">{vendor.tagline}</p>
      <div className="mt-6 flex items-center justify-between gap-4 text-sm">
        <div className="rounded-2xl bg-slate-100 px-3 py-2 text-slate-700">{vendor.city}</div>
        <Link href={`/vendors/${vendor.slug}`} className="font-semibold text-slate-950 transition hover:text-emerald-600">
          View storefront →
        </Link>
      </div>
    </article>
  );
}
