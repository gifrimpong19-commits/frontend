import Footer from "@/components/Footer";
import NavBar from "@/components/NavBar";
import VendorCard from "@/components/VendorCard";
import { featureItems, vendors } from "@/data";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <NavBar />
      <main className="mx-auto max-w-7xl px-6 pb-20 pt-14 sm:px-8">
        <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-600">AduanePa Fie</p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-tight tracking-tight sm:text-6xl">
              Enjoy the taste in every bite — university food delivery built for Ghanaian campuses.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-600">
              Explore localized vendors by region, city and university. Order from your campus canteen, track your order status, and pay on delivery.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="/signup" className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500">
                Start ordering
              </a>
              <a href="/vendors" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-400 hover:bg-slate-100">
                Browse vendors
              </a>
            </div>
          </div>
          <div className="rounded-[2rem] bg-gradient-to-br from-emerald-600 via-slate-950 to-slate-700 p-10 text-white shadow-2xl shadow-slate-900/20">
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-200">Platform highlight</p>
            <h2 className="mt-6 text-3xl font-semibold leading-tight">Vendor visibility by university, city, and region only.</h2>
            <p className="mt-4 text-slate-100/90 leading-7">
              No generic proximity radius. Only the vendors that are confirmed for your university are shown so students see the right campus kitchens every time.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-white/10 p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-emerald-200">Checkout</p>
                <p className="mt-3 text-sm leading-6 text-slate-100">Pay on delivery initially, with architecture ready for future payment methods.</p>
              </div>
              <div className="rounded-3xl bg-white/10 p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-emerald-200">Order tracking</p>
                <p className="mt-3 text-sm leading-6 text-slate-100">Real-time order stages from placed through delivered, with rider confirmation code handoff.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-24" id="features">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-emerald-600">What the platform offers</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight">Built for students, vendors, riders, and admins.</h2>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white px-5 py-4 text-sm text-slate-600 shadow-sm">
              Vendor, rider and admin workflows with university-scoped order flow.
            </div>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featureItems.map((item) => (
              <div key={item.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-950">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-24" id="vendors">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-emerald-600">Vendor preview</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight">See popular university kitchens.</h2>
            </div>
            <a href="/vendors" className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-400 hover:bg-slate-100">
              View all vendors
            </a>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {vendors.slice(0, 4).map((vendor) => (
              <VendorCard key={vendor.slug} vendor={vendor} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
