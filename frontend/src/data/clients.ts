// Logo klien disimpan di frontend/public/assets/clients/.
// Selama file logo belum ada, yang tampil adalah nama perusahaannya.
export type Client = { name: string; logo: string };

const png = (file: string) => `/assets/clients/${file}.png`;

export const clientRows: Client[][] = [
  [
    { name: 'BCA', logo: '/assets/clients/bca.svg' },
    { name: 'Bank Mandiri', logo: '/assets/clients/mandiri.svg' },
    { name: 'Bank Syariah Indonesia', logo: png('bsi') },
    { name: 'CIMB Niaga', logo: png('cimb-niaga') },
    { name: 'Bank Indonesia', logo: png('bank-indonesia') },
    { name: 'Total Bangun Persada', logo: png('total-bangun-persada') },
    { name: 'Hutama Karya', logo: png('hutama-karya') },
    { name: 'ANTAM', logo: png('antam') },
    { name: 'Adaro', logo: png('adaro') },
    { name: 'PLN', logo: png('pln') },
    { name: 'Pertamina', logo: png('pertamina') },
  ],
  [
    { name: 'SHIMZ', logo: png('shimizu') },
    { name: 'Sucofindo', logo: png('sucofindo') },
    { name: 'Nutrifood', logo: png('nutrifood') },
    { name: 'Puzzle-A', logo: png('puzzle-a') },
    { name: 'RTV', logo: png('rtv') },
    { name: 'KAI', logo: png('kai') },
    { name: 'Garuda Indonesia', logo: png('garuda-indonesia') },
    { name: 'DAMRI', logo: png('damri') },
    { name: 'Mazda', logo: png('mazda') },
    { name: 'Toyota', logo: png('toyota') },
    { name: 'Chery', logo: png('chery') },
  ],
];
