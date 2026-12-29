import { useState } from 'react';

const services = [
  'Cetak DTF', 'Jersey sublimasi', 'Kaos custom', 'Sablon', 'Bordir', 'Seragam kerja', 'Merchandise',
];

// Taruh logo resmi di frontend/public/assets/clients/<file>.png.
// Selama file belum ada, yang tampil adalah nama perusahaannya.
const clientGroups: { sector: string; clients: [file: string, name: string][] }[] = [
  {
    sector: 'Perbankan',
    clients: [['bca', 'BCA'], ['mandiri', 'Bank Mandiri'], ['bsi', 'Bank Syariah Indonesia'], ['cimb-niaga', 'CIMB Niaga'], ['bank-indonesia', 'Bank Indonesia']],
  },
  {
    sector: 'Konstruksi & jasa',
    clients: [['total-bangun-persada', 'Total Bangun Persada'], ['hutama-karya', 'Hutama Karya'], ['shimizu', 'SHIMZ'], ['sucofindo', 'Sucofindo']],
  },
  {
    sector: 'Energi & tambang',
    clients: [['antam', 'ANTAM'], ['adaro', 'Adaro'], ['pln', 'PLN'], ['pertamina', 'Pertamina']],
  },
  {
    sector: 'Transportasi & otomotif',
    clients: [['kai', 'KAI'], ['garuda-indonesia', 'Garuda Indonesia'], ['damri', 'DAMRI'], ['mazda', 'Mazda'], ['toyota', 'Toyota'], ['chery', 'Chery']],
  },
  {
    sector: 'Konsumer & media',
    clients: [['nutrifood', 'Nutrifood'], ['puzzle-a', 'Puzzle-A'], ['rtv', 'RTV']],
  },
];

function ClientLogo({ file, name }: { file: string; name: string }) {
  const [missing, setMissing] = useState(false);
  return (
    <li className="h-20 flex items-center justify-center px-4 bg-white border border-slate-200 rounded-lg text-center">
      {missing ? (
        <span className="text-sm font-bold text-slate-700 leading-snug">{name}</span>
      ) : (
        <img
          src={`/assets/clients/${file}.png`}
          alt={name}
          loading="lazy"
          onError={() => setMissing(true)}
          className="max-h-11 max-w-full object-contain"
        />
      )}
    </li>
  );
}

export default function CompanyProfile() {
  return (
    <section id="keunggulan" className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-8 lg:gap-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#10215c]">Profil Perusahaan</h2>
            <p className="mt-3 text-sm text-slate-500">PT Mayapada Industri Luhur · Tangerang Selatan</p>
            <ul aria-label="Layanan produksi" className="mt-6 flex flex-wrap gap-2">
              {services.map((service) => (
                <li key={service} className="px-3 py-1.5 rounded-full bg-slate-100 text-xs font-semibold text-slate-700">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 text-base leading-8 text-slate-700">
            <p className="text-lg md:text-xl leading-9 text-slate-900">
              MI Apparel merupakan perusahaan di bawah naungan PT Mayapada Industri Luhur yang bergerak di bidang jasa
              custom apparel, konveksi, percetakan tekstil, dan merchandise di Tangerang Selatan.
            </p>
            <p>
              Kami menyediakan berbagai layanan produksi, meliputi cetak DTF, jersey sublimasi, kaos custom, sablon,
              bordir, seragam kerja, hingga merchandise untuk kebutuhan personal, komunitas, perusahaan, dan instansi.
            </p>
            <p>
              Didukung fasilitas workshop dan tim produksi internal, kami mengutamakan kualitas bahan, ketelitian
              pengerjaan, serta hasil produksi yang sesuai dengan kebutuhan pelanggan. Kami melayani berbagai kebutuhan
              apparel custom dengan pilihan produk dan metode produksi yang fleksibel, serta pengiriman ke seluruh
              Indonesia.
            </p>
          </div>
        </div>

        <div className="mt-16 md:mt-20">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-[#10215c] mb-6">
            Portofolio dan Pengalaman
          </h2>
          {clientGroups.map((group) => (
            <div key={group.sector} className="grid md:grid-cols-[180px_1fr] gap-3 md:gap-6 py-5 border-t border-slate-200">
              <h3 className="text-sm font-bold text-slate-500 md:pt-7">{group.sector}</h3>
              <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {group.clients.map(([file, name]) => (
                  <ClientLogo key={file} file={file} name={name} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
