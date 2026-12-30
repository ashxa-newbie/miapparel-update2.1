import { ArrowRight } from 'lucide-react';
import ClientMarquee from './ClientMarquee';

export default function CompanyProfile() {
  return (
    <div id="keunggulan">
      <section className="py-14 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-5 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#10215c]">Tentang Kami</h2>
          <p className="mt-5 text-base md:text-lg leading-8 text-slate-700">
            MI Apparel merupakan perusahaan di bawah naungan PT Mayapada Industri Luhur yang bergerak di bidang jasa
            custom apparel, konveksi, percetakan tekstil, dan merchandise di Tangerang Selatan.
          </p>
          <a
            href="/tentang-kami"
            className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#10215c] text-white text-sm font-bold hover:bg-blue-900"
          >
            Selengkapnya tentang kami <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
      <ClientMarquee />
    </div>
  );
}
