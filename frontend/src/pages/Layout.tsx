import type { ReactNode } from 'react';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      <header className="border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-5 py-4 flex items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-2.5">
            <img src="/logo.png" alt="" className="h-9 w-auto" />
            <span className="font-black italic">MI Apparel</span>
          </a>
          <nav className="flex gap-5 text-sm font-semibold">
            <a href="/" className="hover:text-blue-800">Beranda</a>
            <a href="/artikel" className="hover:text-blue-800">Artikel</a>
          </nav>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-5 py-10">{children}</main>
    </div>
  );
}
