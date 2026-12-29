import { ArrowRight, Building2, MapPin, ShieldCheck, Truck } from 'lucide-react';
import PortfolioLogos from './PortfolioLogos';
import { COMPANY_PROFILE_TEXT } from '../data/portfolioLogos';

const highlights = [
  {
    icon: Building2,
    label: 'Naungan Perusahaan',
    value: 'PT Mayapada Industri Luhur',
  },
  {
    icon: MapPin,
    label: 'Lokasi Workshop',
    value: 'Tangerang Selatan',
  },
  {
    icon: ShieldCheck,
    label: 'Produksi Internal',
    value: 'Workshop & Tim Sendiri',
  },
  {
    icon: Truck,
    label: 'Jangkauan Kirim',
    value: 'Seluruh Indonesia',
  },
];

export default function Advantages() {
  return (
    <section
      id="keunggulan"
      className="py-14 md:py-20 bg-[#f7f8fa] border-b border-slate-200 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 md:space-y-16">
        {/* 1. PROFIL PERUSAHAAN — Ringkasan yang dapat diklik menuju /tentang-kami */}
        <div id="profil-perusahaan">
          <a
            href="/tentang-kami"
            aria-label="Baca profil lengkap perusahaan MI Apparel"
            className="group block bg-white rounded-2xl border border-slate-200 hover:border-blue-300 shadow-xs hover:shadow-lg transition-all duration-300 overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Kolom Kiri — Ringkasan Profil Perusahaan */}
              <div className="lg:col-span-8 p-7 sm:p-9 lg:p-11 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      aria-hidden="true"
                      className="w-8 h-[2px] bg-orange-500 shrink-0"
                    />
                    <span className="text-xs font-extrabold tracking-[0.18em] uppercase text-blue-900">
                      Profil Perusahaan
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-slate-950 tracking-[-0.02em] leading-[1.18] mb-4 group-hover:text-blue-900 transition-colors">
                    MI Apparel — PT Mayapada Industri Luhur
                  </h2>

                  <p className="text-sm sm:text-[15.5px] text-slate-600 leading-relaxed max-w-3xl">
                    {COMPANY_PROFILE_TEXT}
                  </p>
                </div>

                {/* Strip Highlight Ringkas + Tombol Aksi */}
                <div className="mt-7 pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                      Tangerang Selatan
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-blue-800 shrink-0" />
                      Tim Produksi Internal
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Truck className="w-3.5 h-3.5 text-blue-800 shrink-0" />
                      Kirim Seluruh Indonesia
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-2 text-sm font-bold text-blue-900 group-hover:text-orange-600 transition-colors shrink-0">
                    <span>Selengkapnya Tentang Kami</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </div>
              </div>

              {/* Kolom Kanan — Panel Identitas Visual Navy */}
              <div className="lg:col-span-4 bg-gradient-to-br from-[#10215c] via-blue-900 to-[#162b70] text-white p-7 sm:p-9 flex flex-col justify-between relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 w-44 h-44 rounded-full bg-white/5"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-10 -bottom-16 w-40 h-40 rounded-full bg-orange-500/10"
                />

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <img
                      src="/logo.png"
                      alt="MI Apparel"
                      className="h-10 w-auto object-contain brightness-0 invert"
                    />
                    <div className="leading-tight">
                      <p className="text-base font-black italic tracking-wide text-white">
                        MI Apparel
                      </p>
                      <p className="text-[11px] font-medium text-blue-200">
                        More Than Fly
                      </p>
                    </div>
                  </div>

                  <dl className="space-y-3.5 border-t border-white/15 pt-5">
                    {highlights.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div key={item.label} className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                            <Icon className="w-4 h-4 text-orange-300" />
                          </div>
                          <div className="min-w-0">
                            <dt className="text-[11px] text-blue-200/80 font-medium">
                              {item.label}
                            </dt>
                            <dd className="text-xs sm:text-sm font-bold text-white leading-snug">
                              {item.value}
                            </dd>
                          </div>
                        </div>
                      );
                    })}
                  </dl>
                </div>

                <div className="relative z-10 mt-7 pt-5 border-t border-white/15 flex items-center justify-between gap-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-orange-300">
                    Buka Halaman Profil
                  </span>
                  <span className="w-9 h-9 rounded-full bg-white text-[#10215c] flex items-center justify-center shadow-xs transition-transform duration-200 group-hover:translate-x-1">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          </a>
        </div>

        {/* 2. TERIMA KASIH ATAS KEPERCAYAAN ANDA — PORTOFOLIO */}
        <div
          id="portofolio"
          className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden"
        >
          <div className="px-6 pt-8 sm:pt-10 pb-2 text-center">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span aria-hidden="true" className="w-6 h-[2px] bg-orange-500" />
              <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-blue-900">
                Portofolio
              </span>
              <span aria-hidden="true" className="w-6 h-[2px] bg-orange-500" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-[-0.02em] leading-tight">
              Terima Kasih Atas Kepercayaan Anda
            </h3>

            <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-xl mx-auto">
              Berbagai perusahaan, BUMN, instansi, dan brand yang mempercayakan kebutuhan apparel &amp; produksi custom mereka bersama MI Apparel.
            </p>
          </div>

          <PortfolioLogos />
        </div>
      </div>
    </section>
  );
}
