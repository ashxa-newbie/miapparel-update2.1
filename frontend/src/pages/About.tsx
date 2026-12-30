import { useEffect } from 'react';
import Layout from './Layout';
import ClientMarquee from '../components/ClientMarquee';

const services = [
  { title: 'Jersey sublimasi', image: '/assets/poster-jersey.png', text: 'Jersey custom full print untuk sepak bola, futsal, basket, voli, badminton, sepeda, esport, dan komunitas.' },
  { title: 'Kaos custom & sablon', image: '/assets/poster-kaos.png', text: 'Kaos sablon custom berbahan Cotton Combed untuk komunitas, perusahaan, acara, dan brand pakaian.' },
  { title: 'Cetak DTF', image: '/assets/poster-cetak-dtf.png', text: 'Sablon DTF meteran dengan warna tajam, siap press pada berbagai jenis kain.' },
  { title: 'Cutting polyflex', image: '/assets/poster-cutting-polyflex.png', text: 'Nama, nomor punggung, logo minimalis, dan tulisan custom pada berbagai media kain.' },
  { title: 'Merchandise', image: '/assets/poster-lanyard.png', text: 'Lanyard dan merchandise untuk kebutuhan personal, komunitas, perusahaan, dan instansi.' },
  { title: 'Banner & spanduk', image: '/assets/poster-cetak-banner.png', text: 'Media promosi usaha, acara, dan organisasi dengan warna cerah dan tahan cuaca.' },
];

// Isi bagian di bawah ini kalau teks resminya sudah ada. Bagian yang kosong tidak ditampilkan.
const vision = '';
const missions: string[] = [];
const values: { title: string; text: string }[] = [];
const team: { name: string; role: string; photo: string }[] = [];

const heading = 'text-2xl md:text-3xl font-extrabold text-[#10215c] mb-6';

export default function About() {
  useEffect(() => {
    document.title = 'Tentang Kami - MI Apparel';
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', 'Profil MI Apparel, jasa custom apparel, konveksi, percetakan tekstil, dan merchandise di Tangerang Selatan.');
  }, []);

  return (
    <Layout showFooter>
      <header className="max-w-3xl mx-auto text-center">
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[#10215c]">Cerita di Balik MI Apparel</h1>
        <p className="mt-6 text-lg leading-8 text-slate-800">
          MI Apparel merupakan perusahaan di bawah naungan PT Mayapada Industri Luhur yang bergerak di bidang jasa
          custom apparel, konveksi, percetakan tekstil, dan merchandise di Tangerang Selatan.
        </p>
        <p className="mt-4 leading-8 text-slate-600">
          Kami menyediakan berbagai layanan produksi, meliputi cetak DTF, jersey sublimasi, kaos custom, sablon,
          bordir, seragam kerja, hingga merchandise untuk kebutuhan personal, komunitas, perusahaan, dan instansi.
        </p>
        <p className="mt-4 leading-8 text-slate-600">
          Didukung fasilitas workshop dan tim produksi internal, kami mengutamakan kualitas bahan, ketelitian
          pengerjaan, serta hasil produksi yang sesuai dengan kebutuhan pelanggan. Kami melayani berbagai kebutuhan
          apparel custom dengan pilihan produk dan metode produksi yang fleksibel, serta pengiriman ke seluruh Indonesia.
        </p>
      </header>

      <section className="mt-16">
        <h2 className={heading}>Layanan Kami</h2>
        <div className="space-y-10">
          {services.map((service, i) => (
            <article key={service.title} className="grid md:grid-cols-2 gap-6 items-center">
              <img src={service.image} alt={service.title} loading="lazy" className={`w-full rounded-2xl ${i % 2 ? 'md:order-2' : ''}`} />
              <div>
                <h3 className="text-xl font-bold text-slate-900">{service.title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{service.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {(vision || missions.length > 0) && (
        <section className="mt-16">
          <h2 className={heading}>Visi & Misi</h2>
          {vision && <p className="text-lg leading-8">{vision}</p>}
          <ol className="mt-4 list-decimal pl-5 space-y-2 text-slate-700">
            {missions.map((m) => <li key={m}>{m}</li>)}
          </ol>
        </section>
      )}

      {values.length > 0 && (
        <section className="mt-16">
          <h2 className={heading}>Nilai Kami</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl bg-slate-50 p-5">
                <h3 className="font-bold">{v.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{v.text}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {team.length > 0 && (
        <section className="mt-16">
          <h2 className={heading}>Tim Kami</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {team.map((person) => (
              <figure key={person.name}>
                <img src={person.photo} alt={person.name} className="w-full aspect-square object-cover rounded-2xl" />
                <figcaption className="mt-2">
                  <p className="font-bold">{person.name}</p>
                  <p className="text-sm text-slate-500">{person.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <div className="mt-16 -mx-5 rounded-2xl overflow-hidden">
        <ClientMarquee />
      </div>
    </Layout>
  );
}
