export interface PortfolioLogoItem {
  name: string;
  image: string;
  alt: string;
  /** Tailwind max-height / max-width tuning to balance visual weight like the reference wall */
  heightClass: string;
}

export const COMPANY_PROFILE_TEXT =
  'MI Apparel merupakan perusahaan di bawah naungan PT Mayapada Industri Luhur yang bergerak di bidang jasa custom apparel, konveksi, percetakan tekstil, dan merchandise di Tangerang Selatan. Kami menyediakan berbagai layanan produksi, meliputi cetak DTF, jersey sublimasi, kaos custom, sablon, bordir, seragam kerja, hingga merchandise untuk kebutuhan personal, komunitas, perusahaan, dan instansi. Didukung fasilitas workshop dan tim produksi internal, kami mengutamakan kualitas bahan, ketelitian pengerjaan, serta hasil produksi yang sesuai dengan kebutuhan pelanggan. Kami melayani berbagai kebutuhan apparel custom dengan pilihan produk dan metode produksi yang fleksibel, serta pengiriman ke seluruh Indonesia.';

export const COMPANY_PROFILE_PARAGRAPHS = [
  'MI Apparel merupakan perusahaan di bawah naungan PT Mayapada Industri Luhur yang bergerak di bidang jasa custom apparel, konveksi, percetakan tekstil, dan merchandise di Tangerang Selatan.',
  'Kami menyediakan berbagai layanan produksi, meliputi cetak DTF, jersey sublimasi, kaos custom, sablon, bordir, seragam kerja, hingga merchandise untuk kebutuhan personal, komunitas, perusahaan, dan instansi.',
  'Didukung fasilitas workshop dan tim produksi internal, kami mengutamakan kualitas bahan, ketelitian pengerjaan, serta hasil produksi yang sesuai dengan kebutuhan pelanggan. Kami melayani berbagai kebutuhan apparel custom dengan pilihan produk dan metode produksi yang fleksibel, serta pengiriman ke seluruh Indonesia.',
];

/**
 * 22 logo klien & instansi MI Apparel, dikelompokkan per baris
 * mengikuti komposisi visual referensi (5 / 6 / 5 / 6).
 */
export const portfolioLogoRows: PortfolioLogoItem[][] = [
  // Baris 1 — Perbankan & Lembaga Keuangan
  [
    {
      name: 'BCA',
      image: '/assets/payment/bca.svg',
      alt: 'Logo BCA',
      heightClass: 'h-8 sm:h-10 lg:h-11',
    },
    {
      name: 'Bank Mandiri',
      image: '/assets/payment/mandiri.svg',
      alt: 'Logo Bank Mandiri',
      heightClass: 'h-8 sm:h-10 lg:h-11',
    },
    {
      name: 'BSI (Bank Syariah Indonesia)',
      image: '/assets/portfolio/bsi.png',
      alt: 'Logo BSI Bank Syariah Indonesia',
      heightClass: 'h-10 sm:h-11 lg:h-12',
    },
    {
      name: 'CIMB Niaga',
      image: '/assets/portfolio/cimb-niaga.png',
      alt: 'Logo CIMB Niaga',
      heightClass: 'h-6 sm:h-7 lg:h-8',
    },
    {
      name: 'Bank Indonesia',
      image: '/assets/portfolio/bank-indonesia.png',
      alt: 'Logo Bank Indonesia',
      heightClass: 'h-7 sm:h-8 lg:h-9',
    },
  ],
  // Baris 2 — Konstruksi, Pertambangan & Energi
  [
    {
      name: 'Total Bangun Persada',
      image: '/assets/portfolio/total-bangun-persada.png',
      alt: 'Logo Total Bangun Persada',
      heightClass: 'h-11 sm:h-12 lg:h-14',
    },
    {
      name: 'Hutama Karya (HK)',
      image: '/assets/portfolio/hutama-karya.png',
      alt: 'Logo Hutama Karya',
      heightClass: 'h-9 sm:h-11 lg:h-12',
    },
    {
      name: 'ANTAM',
      image: '/assets/portfolio/antam.png',
      alt: 'Logo ANTAM',
      heightClass: 'h-10 sm:h-12 lg:h-13',
    },
    {
      name: 'Adaro',
      image: '/assets/portfolio/adaro.png',
      alt: 'Logo Adaro',
      heightClass: 'h-8 sm:h-9 lg:h-10',
    },
    {
      name: 'PLN',
      image: '/assets/portfolio/pln.png',
      alt: 'Logo PLN',
      heightClass: 'h-11 sm:h-12 lg:h-14',
    },
    {
      name: 'Pertamina',
      image: '/assets/portfolio/pertamina.png',
      alt: 'Logo Pertamina',
      heightClass: 'h-10 sm:h-11 lg:h-12',
    },
  ],
  // Baris 3 — Konstruksi Global, Pengujian, FMCG, Edukasi & Media
  [
    {
      name: 'SHIMZ',
      image: '/assets/portfolio/shimz.png',
      alt: 'Logo SHIMZ Shimizu Corporation',
      heightClass: 'h-9 sm:h-10 lg:h-11',
    },
    {
      name: 'Sucofindo',
      image: '/assets/portfolio/sucofindo.png',
      alt: 'Logo Sucofindo',
      heightClass: 'h-10 sm:h-11 lg:h-12',
    },
    {
      name: 'Nutrifood',
      image: '/assets/portfolio/nutrifood.png',
      alt: 'Logo Nutrifood',
      heightClass: 'h-11 sm:h-12 lg:h-14',
    },
    {
      name: 'Puzzle-A',
      image: '/assets/portfolio/puzzle-a.png',
      alt: 'Logo Puzzle-A',
      heightClass: 'h-9 sm:h-10 lg:h-11',
    },
    {
      name: 'RTV',
      image: '/assets/portfolio/rtv.png',
      alt: 'Logo RTV Rajawali Televisi',
      heightClass: 'h-9 sm:h-11 lg:h-12',
    },
  ],
  // Baris 4 — Transportasi & Otomotif
  [
    {
      name: 'KAI',
      image: '/assets/portfolio/kai.png',
      alt: 'Logo KAI',
      heightClass: 'h-9 sm:h-10 lg:h-12',
    },
    {
      name: 'Garuda Indonesia',
      image: '/assets/portfolio/garuda-indonesia.png',
      alt: 'Logo Garuda Indonesia',
      heightClass: 'h-9 sm:h-10 lg:h-12',
    },
    {
      name: 'DAMRI',
      image: '/assets/portfolio/damri.png',
      alt: 'Logo DAMRI',
      heightClass: 'h-7 sm:h-8 lg:h-9',
    },
    {
      name: 'Mazda',
      image: '/assets/portfolio/mazda.png',
      alt: 'Logo Mazda',
      heightClass: 'h-9 sm:h-10 lg:h-11',
    },
    {
      name: 'Toyota',
      image: '/assets/portfolio/toyota.png',
      alt: 'Logo Toyota',
      heightClass: 'h-9 sm:h-10 lg:h-11',
    },
    {
      name: 'Chery',
      image: '/assets/portfolio/chery.png',
      alt: 'Logo Chery',
      heightClass: 'h-8 sm:h-9 lg:h-10',
    },
  ],
];

export const portfolioLogos: PortfolioLogoItem[] = portfolioLogoRows.flat();
