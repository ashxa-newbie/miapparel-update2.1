import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Palette,
  Phone,
  ShieldCheck,
  Sparkles,
  Target,
  Truck,
} from 'lucide-react';
import Layout from './Layout';
import PortfolioLogos from '../components/PortfolioLogos';
import { useAppConfig } from '../contexts/ConfigContext';
import { COMPANY_PROFILE_PARAGRAPHS } from '../data/portfolioLogos';

const missions = [
  {
    number: '01',
    title: 'Kualitas Bahan & Pengerjaan',
    desc: 'Mengutamakan pemilihan material yang nyaman dan tahan lama serta ketelitian di setiap tahap pencetakan, bordir, dan penjahitan.',
  },
  {
    number: '02',
    title: 'Produksi Internal Terintegrasi',
    desc: 'Mengelola fasilitas workshop dan tim produksi internal agar koordinasi desain, kontrol kualitas, dan jadwal pengerjaan tetap terjaga.',
  },
  {
    number: '03',
    title: 'Produk & Metode Fleksibel',
    desc: 'Menghadirkan beragam pilihan produk dan teknik produksi yang menyesuaikan kebutuhan personal, komunitas, perusahaan, hingga instansi.',
  },
  {
    number: '04',
    title: 'Pengiriman & Layanan Andal',
    desc: 'Memberikan layanan konsultasi yang responsif serta pengemasan aman dengan jangkauan pengiriman ke seluruh Indonesia.',
  },
];

const values = [
  {
    icon: ShieldCheck,
    title: 'Kualitas Terjaga',
    desc: 'Setiap pesanan melalui pemeriksaan kualitas (QC) internal sebelum dikemas dan dikirim ke pelanggan.',
  },
  {
    icon: Sparkles,
    title: 'Ketelitian Pengerjaan',
    desc: 'Mulai dari detail warna cetak, presisi bordir, hingga kerapian jahitan dikerjakan secara cermat.',
  },
  {
    icon: Layers,
    title: 'Fleksibel & Adaptif',
    desc: 'Melayani pilihan produk dan metode produksi beragam untuk skala satuan maupun pengadaan partai besar.',
  },
  {
    icon: Truck,
    title: 'Jangkauan Nasional',
    desc: 'Dukungan ekspedisi terpercaya untuk pengiriman pesanan yang aman dari Tangerang Selatan ke seluruh Indonesia.',
  },
];

const services = [
  {
    title: 'Cetak DTF',
    desc: 'Cetak sablon digital Direct Transfer Film resolusi tinggi dengan warna solid, tajam, dan siap press.',
    image: '/assets/katalog/katalog-dtf.png',
  },
  {
    title: 'Jersey Sublimasi',
    desc: 'Jersey custom full print untuk olahraga, tim, komunitas, dan event dengan bahan breathable.',
    image: '/assets/katalog/katalog-jersey.png',
  },
  {
    title: 'Kaos Custom & Sablon',
    desc: 'Produksi kaos Cotton Combed 24s/30s dengan pilihan sablon DTF, plastisol, maupun polyflex.',
    image: '/assets/katalog/katalog-kaos.png',
  },
  {
    title: 'Seragam Kerja & Bordir',
    desc: 'Kemeja PDH, PDL, polo shirt, dan seragam instansi lengkap dengan aplikasi bordir komputer presisi.',
    image: '/assets/katalog/katalog-kemeja.png',
  },
  {
    title: 'Banner & Media Promosi',
    desc: 'Cetak spanduk, banner indoor/outdoor, dan media promosi usaha dengan hasil tajam tahan cuaca.',
    image: '/assets/katalog/katalog-banner.png',
  },
  {
    title: 'Merchandise Custom',
    desc: 'Lanyard full print, topi bordir, mug keramik, dan tumbler stainless untuk event serta corporate gift.',
    image: '/assets/katalog/katalog-lanyard.png',
  },
];

const specs = [
  { label: 'Badan Usaha', value: 'PT Mayapada Industri Luhur' },
  { label: 'Kapasitas Produksi', value: 'Hingga 3.000 pcs / minggu' },
  { label: 'Minimum Pemesanan', value: 'Mulai 1 pcs (produk tertentu)' },
  { label: 'Basis Workshop', value: 'Tangerang Selatan' },
  { label: 'Jangkauan Pengiriman', value: 'Seluruh Indonesia' },
];

function AboutContent() {
  const { config: siteConfig } = useAppConfig();

  const waHref = siteConfig
    ? `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(
        'Halo Admin MI Apparel, saya ingin konsultasi mengenai layanan produksi custom.'
      )}`
    : 'https://wa.me/6282225511082';

  const mapsHref =
    siteConfig?.googleMapsUrl ||
    'https://www.google.com/maps/search/?api=1&query=MI+Apparel+Jl.+Guru+Kojar+No.+154%2C+Jurang+Mangu+Barat%2C+Tangerang+Selatan';

  useEffect(() => {
    document.title = 'Tentang Kami - Profil Perusahaan MI Apparel';
    const desc =
      'Profil perusahaan MI Apparel di bawah naungan PT Mayapada Industri Luhur. Jasa custom apparel, konveksi, percetakan tekstil, dan merchandise di Tangerang Selatan.';

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', desc);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${window.location.origin}/tentang-kami`);
  }, []);

  return (
    <div className="bg-white text-slate-900">
      {/* 1. Hero / Header Intro */}
      <section className="relative bg-gradient-to-br from-[#0e1d52] via-[#152a6e] to-[#0f2259] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-blue-400/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-orange-500/10 blur-3xl"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 relative z-10">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-blue-200 mb-6"
          >
            <a href="/" className="hover:text-white transition-colors inline-flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              Beranda
            </a>
            <span className="opacity-50">/</span>
            <span className="text-white font-semibold">Tentang Kami</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[11px] font-bold tracking-[0.14em] uppercase text-orange-300 mb-5">
                <Building2 className="w-3.5 h-3.5" />
                <span>PT Mayapada Industri Luhur · More Than Fly</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.025em] leading-[1.12] mb-5">
                Profil Perusahaan <span className="text-orange-400">MI Apparel</span>
              </h1>

              <p className="text-sm sm:text-base lg:text-[17px] text-blue-100/90 leading-relaxed max-w-2xl mb-8">
                Mitra jasa custom apparel, konveksi, percetakan tekstil, dan merchandise di Tangerang Selatan dengan fasilitas workshop serta tim produksi internal untuk melayani kebutuhan personal hingga instansi di seluruh Indonesia.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm px-6 py-3.5 rounded-full shadow-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Konsultasi via WhatsApp</span>
                </a>
                <a
                  href="/#katalog"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-sm px-6 py-3.5 rounded-full transition-colors"
                >
                  <span>Lihat Katalog Produk</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Panel Ringkasan Kapabilitas */}
            <div className="lg:col-span-5">
              <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/15">
                  <img
                    src="/logo.png"
                    alt="MI Apparel Logo"
                    className="h-10 w-auto object-contain brightness-0 invert"
                  />
                  <div>
                    <p className="text-sm font-black italic tracking-wide text-white">
                      MI Apparel
                    </p>
                    <p className="text-xs text-blue-200">
                      Ringkasan Operasional
                    </p>
                  </div>
                </div>

                <dl className="divide-y divide-white/15">
                  {specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="py-3 flex items-center justify-between gap-4 text-xs sm:text-sm"
                    >
                      <dt className="text-blue-200/85">{spec.label}</dt>
                      <dd className="font-bold text-white text-right">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Tentang Kami — Profil Lengkap + Visual Workshop/Produk */}
      <section className="py-14 md:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Visual Collage */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
              <div className="space-y-3.5">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-xs">
                  <img
                    src="/assets/katalog/katalog-jersey.png"
                    alt="Produksi jersey sublimasi MI Apparel"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-xs">
                  <img
                    src="/assets/katalog/katalog-kaos.png"
                    alt="Kaos custom dan sablon MI Apparel"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-3.5 pt-6">
                <div className="aspect-square rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-xs">
                  <img
                    src="/assets/katalog/katalog-dtf.png"
                    alt="Layanan cetak DTF MI Apparel"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-xs">
                  <img
                    src="/assets/katalog/katalog-kemeja.png"
                    alt="Seragam kerja dan bordir MI Apparel"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Narasi Resmi */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-4">
                <span aria-hidden="true" className="w-8 h-[2px] bg-orange-500" />
                <span className="text-xs font-extrabold tracking-[0.18em] uppercase text-blue-900">
                  Tentang Kami
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 tracking-[-0.02em] leading-[1.16] mb-6">
                Solusi Custom Apparel &amp; Produksi Tekstil dari Workshop Internal
              </h2>

              <div className="space-y-4 text-sm sm:text-[15.5px] text-slate-600 leading-relaxed">
                {COMPANY_PROFILE_PARAGRAPHS.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  'Kebutuhan Personal & Komunitas',
                  'Pengadaan Perusahaan & Instansi',
                  'Pilihan Produk & Metode Fleksibel',
                  'Pengiriman ke Seluruh Indonesia',
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-blue-800 shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Visi & Misi */}
      <section className="py-14 md:py-20 bg-[#f7f8fa] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span aria-hidden="true" className="w-6 h-[2px] bg-orange-500" />
              <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-blue-900">
                Arah &amp; Tujuan
              </span>
              <span aria-hidden="true" className="w-6 h-[2px] bg-orange-500" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-[-0.02em]">
              Visi &amp; Misi Perusahaan
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Visi */}
            <div className="lg:col-span-5 bg-[#10215c] text-white rounded-2xl p-7 sm:p-9 border-t-4 border-orange-500 flex flex-col justify-center">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-5">
                <Target className="w-6 h-6 text-orange-300" />
              </div>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-blue-200 mb-3">
                Visi Kami
              </p>
              <p className="text-lg sm:text-xl font-bold leading-relaxed text-white">
                Menjadi mitra produksi custom apparel, konveksi, percetakan tekstil, dan merchandise yang dipercaya oleh pelanggan personal, komunitas, perusahaan, dan instansi di seluruh Indonesia.
              </p>
            </div>

            {/* Misi */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-7 sm:p-9">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center">
                  <Palette className="w-5 h-5" />
                </div>
                <p className="text-xs font-extrabold tracking-[0.2em] uppercase text-blue-900">
                  Misi Kami
                </p>
              </div>

              <div className="divide-y divide-slate-200">
                {missions.map((mission) => (
                  <div key={mission.number} className="py-4 first:pt-0 last:pb-0 flex gap-4">
                    <span className="font-mono text-xs font-bold text-orange-600 pt-1 shrink-0 tabular-nums">
                      {mission.number}
                    </span>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-slate-950 mb-1">
                        {mission.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {mission.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Nilai Kerja & Komitmen */}
      <section className="py-14 md:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span aria-hidden="true" className="w-6 h-[2px] bg-orange-500" />
              <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-blue-900">
                Komitmen Kami
              </span>
              <span aria-hidden="true" className="w-6 h-[2px] bg-orange-500" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-[-0.02em]">
              Nilai Kerja MI Apparel
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="bg-[#f8f9fa] rounded-2xl border border-slate-200 p-6 hover:border-blue-300 hover:bg-white hover:shadow-md transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-blue-900 text-white flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-extrabold text-slate-950 mb-2">
                    {val.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Layanan & Produk Utama */}
      <section className="py-14 md:py-20 bg-[#f7f8fa] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span aria-hidden="true" className="w-8 h-[2px] bg-orange-500" />
                <span className="text-xs font-extrabold tracking-[0.18em] uppercase text-blue-900">
                  Layanan Produksi
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-[-0.02em]">
                Solusi Lengkap di Satu Workshop
              </h2>
            </div>
            <a
              href="/#katalog"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-900 hover:text-orange-600 transition-colors shrink-0"
            >
              <span>Jelajahi Katalog Lengkap</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((service) => (
              <a
                key={service.title}
                href="/#katalog"
                className="group bg-white rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-md overflow-hidden transition-all flex flex-col"
              >
                <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-base font-extrabold text-slate-950 group-hover:text-blue-900 mb-1.5">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">
                    {service.desc}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Portofolio Klien */}
      <section id="portofolio" className="py-14 md:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-4">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span aria-hidden="true" className="w-6 h-[2px] bg-orange-500" />
              <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-blue-900">
                Portofolio
              </span>
              <span aria-hidden="true" className="w-6 h-[2px] bg-orange-500" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-[-0.02em]">
              Terima Kasih Atas Kepercayaan Anda
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-2">
              Berbagai perusahaan, BUMN, instansi, dan organisasi yang pernah bekerja sama bersama MI Apparel.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 overflow-hidden mt-6">
            <PortfolioLogos />
          </div>
        </div>
      </section>

      {/* 7. Workshop & Kontak CTA */}
      <section className="py-14 md:py-20 bg-[#f7f8fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#10215c] via-blue-900 to-[#162b70] text-white rounded-3xl p-8 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-sm">
            <div className="lg:col-span-7">
              <span className="inline-block text-xs font-bold tracking-[0.18em] uppercase text-orange-300 mb-3">
                Hubungi &amp; Kunjungi Workshop
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight mb-4">
                Siap Diskusikan Kebutuhan Produksi Apparel Anda?
              </h2>
              <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed mb-6 max-w-2xl">
                Tim admin kami siap membantu konsultasi pilihan bahan, metode cetak, estimasi waktu, hingga penawaran harga untuk kebutuhan satuan maupun partai besar.
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm px-6 py-3 rounded-full transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat WhatsApp Admin</span>
                </a>
                <a
                  href={mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-[#10215c] hover:bg-blue-50 font-bold text-sm px-6 py-3 rounded-full transition-colors"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Buka Google Maps</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white/10 border border-white/15 rounded-2xl p-6 space-y-4 text-xs sm:text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-orange-300 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white mb-0.5">Alamat Workshop</p>
                  <p className="text-blue-100/90 leading-relaxed">
                    {siteConfig?.address ||
                      'Jl. Guru Kojar No. 154, Jurang Mangu Barat, Tangerang Selatan'}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-orange-300 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white mb-0.5">Telepon / WhatsApp</p>
                  <p className="text-blue-100/90">
                    {siteConfig?.whatsapp.display || '0822-2551-1082'}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-orange-300 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white mb-0.5">Email</p>
                  <p className="text-blue-100/90">
                    {siteConfig?.email || 'flymiapparel@gmail.com'}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-orange-300 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white mb-0.5">Jam Operasional (WIB)</p>
                  <p className="text-blue-100/90 tabular-nums">
                    Senin–Jumat: 08.00 – 20.00 · Sabtu: 08.00 – 18.00 · Minggu: Libur
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function About() {
  return (
    <Layout showFooter fullWidth>
      <AboutContent />
    </Layout>
  );
}
