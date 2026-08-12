export default function Footer() {
  return (
    <footer className="border-t border-slate-200/70 bg-slate-50 px-6 py-8 text-sm text-slate-600">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} AduanePa Fie. Built for university food delivery.</p>
        <div className="flex flex-wrap gap-4">
          <a href="#features" className="hover:text-slate-900">Features</a>
          <a href="#vendors" className="hover:text-slate-900">Vendors</a>
          <a href="#platform" className="hover:text-slate-900">Platform</a>
        </div>
      </div>
    </footer>
  );
}
