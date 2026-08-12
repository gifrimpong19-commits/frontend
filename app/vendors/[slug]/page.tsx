import Link from "next/link";
import { vendors } from "@/data";

interface VendorPageProps {
  params: { slug: string };
}

export default function VendorDetailPage({ params }: VendorPageProps) {
  const vendor = vendors.find((item) => item.slug === params.slug);

  if (!vendor) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-20 text-slate-950">
        <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-xl">
          <h1 className="text-3xl font-semibold">Vendor not found</h1>
          <p className="mt-4 text-slate-600">Please return to the vendor list and choose another store.</p>
          <Link href="/vendors" className="mt-8 inline-flex rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-500">
            Back to vendors
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <div className="border-b border-slate-200 bg-white py-6 shadow-sm">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-600">Storefront</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight">{vendor.name}</h1>
            <p className="mt-3 text-sm text-slate-600">{vendor.tagline}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <span className={`rounded-full px-4 py-2 text-sm font-semibold ${vendor.status === "open" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
              {vendor.status === "open" ? "Open now" : "Closed"}
            </span>
            <Link href="/vendors" className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 transition hover:border-slate-400 hover:bg-slate-100">
              Back to vendors
            </Link>
          </div>
        </div>
      </div>
      <main className="mx-auto max-w-7xl px-6 py-12 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="space-y-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <h2 className="text-2xl font-semibold text-slate-950">Menu categories</h2>
                <p className="mt-2 text-sm text-slate-600">Browse products and special deals available at this vendor.</p>
              </div>
              <div className="space-y-2 rounded-3xl bg-slate-50 p-4 text-sm text-slate-600">
                <p>
                  University: <span className="font-semibold text-slate-950">{vendor.university}</span>
                </p>
                <p>
                  City: <span className="font-semibold text-slate-950">{vendor.city}</span>
                </p>
                <p>
                  Region: <span className="font-semibold text-slate-950">{vendor.region}</span>
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {vendor.products.map((product) => (
                <div key={product.name} className="rounded-3xl border border-slate-200 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold text-slate-950">{product.name}</h3>
                      <p className="mt-2 text-sm text-slate-600">{product.description}</p>
                    </div>
                    <span className="text-lg font-semibold text-slate-900">{product.price}</span>
                  </div>
                  {product.deal && <p className="mt-4 rounded-2xl bg-emerald-50 px-4 py-2 text-sm text-emerald-700">Deal: {product.deal}</p>}
                  <button className="mt-5 inline-flex rounded-full bg-emerald-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500">
                    Add to cart
                  </button>
                </div>
              ))}
            </div>
          </section>
          <aside className="space-y-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="rounded-3xl bg-slate-50 p-6">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Order rules</p>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                One cart per vendor. Add products here, then proceed to checkout using the local delivery address from your profile.
              </p>
            </div>
            <div className="rounded-3xl bg-emerald-600 p-6 text-white">
              <p className="text-sm uppercase tracking-[0.24em] text-emerald-200">Delivery flow</p>
              <p className="mt-4 text-sm leading-6 text-white/90">
                Order placed → received by vendor → preparing → ready for pickup → out for delivery → delivered with confirmation code.
              </p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
