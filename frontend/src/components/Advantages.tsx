const capabilities = [
  {
    index: '01',
    title: 'Workshop & Tim Sendiri',
    desc: 'Seluruh tahap dikerjakan langsung oleh tim internal tanpa pihak ketiga. Koordinasi revisi lebih singkat dan struktur biaya tetap transparan.',
  },
  {
    index: '02',
    title: 'Kualitas Printing Tajam & Awet',
    desc: 'Menggunakan mesin sublimasi dan DTF generasi terbaru untuk menghasilkan detail grafis presisi, warna solid, dan daya rekat tahan pencucian rutin.',
  },
  {
    index: '03',
    title: 'Jahitan Kuat & Rapi',
    desc: 'Setiap unit melewati pemeriksaan kualitas (QC) sebelum pengemasan—mencakup kerapatan jahitan, kerapian obras, dan kesesuaian ukuran.',
  },
  {
    index: '04',
    title: 'Pengerjaan Tepat Waktu',
    desc: 'Jadwal produksi disusun per batch sesuai antrean masuk agar target penyelesaian yang disepakati dapat dipantau dan dipenuhi secara disiplin.',
  },
  {
    index: '05',
    title: 'Pengiriman ke Seluruh Indonesia',
    desc: 'Pesanan dikemas aman dan siap dikirim lewat ekspedisi kargo terpercaya seperti J&T Cargo, JNE, dan SiCepat, atau diambil langsung di workshop.',
  },
];

const productionSpecs = [
  { label: 'Minimum order', value: 'Mulai 1 pcs' },
  { label: 'Kontrol kualitas', value: 'QC internal per batch' },
  { label: 'Basis workshop', value: 'Tangerang Selatan' },
];

export default function Advantages() {
  return (
    <section
      id="keunggulan"
      className="py-16 md:py-24 bg-[#f7f8fa] border-b border-slate-200 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header — Asymmetrical Left-Aligned */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-10 md:pb-14 border-b border-slate-300">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-4">
              <span aria-hidden="true" className="w-8 h-[2px] bg-orange-600 shrink-0" />
              <span className="text-xs font-bold tracking-[0.18em] uppercase text-slate-600">
                Mengapa Kami · Keunggulan MI Apparel
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-slate-950 tracking-[-0.025em] leading-[1.1]">
              Diproduksi langsung di lini kerja kami, bukan dilempar ke perantara.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
              Sebagai fasilitas manufaktur apparel terintegrasi, kami menjaga kendali penuh mulai
              dari pencetakan, pemotongan pola, penjahitan, hingga pengiriman pesanan satuan maupun
              partai instansi.
            </p>
          </div>
        </div>

        {/* Main Asymmetric Content: Capacity Anchor + Minimalist Editorial List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-10 md:pt-14 items-start">
          {/* Left Anchor Block: Featured Production Capacity */}
          <div className="lg:col-span-5 bg-[#10215c] text-white border-t-[3px] border-orange-500 p-7 sm:p-9 lg:p-10">
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-blue-200 mb-6">
              Kapasitas Produksi
            </p>

            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-5">
              <span className="text-6xl sm:text-7xl lg:text-[84px] font-black tracking-[-0.04em] leading-none text-white tabular-nums">
                3.000
              </span>
              <span className="text-base sm:text-lg font-semibold text-blue-200 whitespace-nowrap">
                pcs / minggu
              </span>
            </div>

            <p className="text-sm sm:text-[15px] text-blue-100/85 leading-relaxed mb-8 max-w-md">
              Siap menangani pesanan partai besar, kebutuhan seragam perusahaan, hingga pengadaan
              instansi dengan standar warna dan ukuran yang konsisten.
            </p>

            <dl className="border-t border-white/15 divide-y divide-white/15">
              {productionSpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="py-3.5 flex items-center justify-between gap-4 text-xs sm:text-sm"
                >
                  <dt className="text-blue-200/80">{spec.label}</dt>
                  <dd className="font-semibold text-white text-right">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Editorial Ledger: Horizontal Structured Rows */}
          <div className="lg:col-span-7">
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-slate-500 mb-4">
              Standar Operasional &amp; Layanan
            </p>

            <div className="border-t border-slate-300 divide-y divide-slate-200 border-b border-slate-300">
              {capabilities.map((item) => (
                <article
                  key={item.index}
                  className="group py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-[44px_minmax(170px,220px)_1fr] gap-y-2 sm:gap-x-5 items-baseline transition-colors"
                >
                  <span className="hidden sm:inline-block font-mono text-xs font-bold tracking-wider text-orange-600 tabular-nums">
                    {item.index}
                  </span>

                  <div className="flex items-baseline gap-2.5 sm:block">
                    <span className="sm:hidden font-mono text-xs font-bold text-orange-600 tabular-nums shrink-0">
                      {item.index}
                    </span>
                    <h3 className="text-base sm:text-[17px] font-bold text-slate-950 leading-snug group-hover:text-[#10215c] transition-colors">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed pl-6 sm:pl-0">
                    {item.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
