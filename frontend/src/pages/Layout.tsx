import type { ReactNode } from 'react';
import { AppProvider } from '../contexts/ConfigContext';
import Footer from '../components/Footer';
import BackToTop from '../components/BackToTop';
import WhatsAppButton from '../components/WhatsAppButton';

type Props = {
  children: ReactNode;
  showFooter?: boolean;
};

export default function Layout({ children, showFooter = false }: Props) {
  const content = (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 font-sans">
      <header className="border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-5 py-4 flex items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-2.5">
            <img src="/logo.png" alt="MI Apparel" className="h-9 w-auto" />
            <span className="font-black italic">MI Apparel</span>
          </a>
          <nav className="flex gap-5 text-sm font-semibold">
            <a href="/" className="hover:text-blue-800">Beranda</a>
            <a href="/tentang-kami" className="hover:text-blue-800">Tentang Kami</a>
            <a href="/artikel" className="hover:text-blue-800">Artikel</a>
          </nav>
        </div>
      </header>
      <main className="w-full flex-1 max-w-5xl mx-auto px-5 py-10">{children}</main>
      {showFooter && (
        <>
          <Footer homePrefix="/" />
          <BackToTop />
          <WhatsAppButton />
        </>
      )}
    </div>
  );

  return showFooter ? <AppProvider>{content}</AppProvider> : content;
}
