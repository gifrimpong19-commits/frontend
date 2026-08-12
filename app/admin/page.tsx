import Footer from "@/components/Footer";
import NavBar from "@/components/NavBar";

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <NavBar />
      <main className="mx-auto max-w-6xl px-6 pb-20 pt-14 sm:px-8">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-600">Admin dashboard</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight">Platform oversight for vendors, riders and orders.</h1>
          </div>
          <p className="max-w-xl text-sm text-slate-600">
            Approve new accounts, review verification documents, and monitor order status across universities and regions.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-950">Account approvals</h2>
            <p className="mt-3 text-sm text-slate-600">Review vendor and rider applications, verify documents, and assign unique IDs after approval.</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-950">Order oversight</h2>
            <p className="mt-3 text-sm text-slate-600">Filter orders by status, vendor, university, or date to intervene in disputes and stuck orders.</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-950">Location management</h2>
            <p className="mt-3 text-sm text-slate-600">Manage the master list of Ghanaian universities and their city/region mappings.</p>
          </div>
        </div>

        <section className="mt-12 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-950">Quick actions</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <button className="rounded-3xl border border-slate-300 bg-slate-50 px-5 py-4 text-left text-sm font-medium text-slate-900 transition hover:border-slate-400 hover:bg-slate-100">
              Review new vendor accounts
            </button>
            <button className="rounded-3xl border border-slate-300 bg-slate-50 px-5 py-4 text-left text-sm font-medium text-slate-900 transition hover:border-slate-400 hover:bg-slate-100">
              Manage rider verifications
            </button>
            <button className="rounded-3xl border border-slate-300 bg-slate-50 px-5 py-4 text-left text-sm font-medium text-slate-900 transition hover:border-slate-400 hover:bg-slate-100">
              View all orders
            </button>
            <button className="rounded-3xl border border-slate-300 bg-slate-50 px-5 py-4 text-left text-sm font-medium text-slate-900 transition hover:border-slate-400 hover:bg-slate-100">
              Update university list
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
