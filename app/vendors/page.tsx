import Footer from "@/components/Footer";
import NavBar from "@/components/NavBar";
import VendorCard from "@/components/VendorCard";
import { vendors } from "@/data";

export default function VendorsPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <NavBar />
      <main className="mx-auto max-w-7xl px-6 pb-20 pt-14 sm:px-8">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-600">Vendor marketplace</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight">All campus vendors by university, city, and region.</h1>
          </div>
          <p className="max-w-xl text-sm text-slate-600">
            Only vendors configured for your selected university are shown. Closed kitchens are visible, but disabled until they reopen.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {vendors.map((vendor) => (
            <VendorCard key={vendor.slug} vendor={vendor} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
