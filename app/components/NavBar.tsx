import Link from "next/link";

export default function NavBar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <Link href="/" className="text-lg font-semibold tracking-tight text-slate-950">
          AduanePa Fie
        </Link>
        <nav className="flex flex-wrap items-center gap-3 text-sm text-slate-700">
          <Link href="/vendors" className="rounded-full px-4 py-2 transition hover:bg-slate-100">
            Vendors
          </Link>
          <Link href="/signup" className="rounded-full px-4 py-2 transition hover:bg-slate-100">
            Sign up
          </Link>
          <Link href="/login" className="rounded-full px-4 py-2 transition hover:bg-slate-100">
            Login
          </Link>
          <Link href="/admin" className="rounded-full border border-slate-300 px-4 py-2 text-slate-600 transition hover:border-slate-400">
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
