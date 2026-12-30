import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { clientRows, type Client } from '../data/clients';

function LogoCard({ client, copy }: { client: Client; copy: boolean }) {
  const [missing, setMissing] = useState(false);
  return (
    <li
      aria-hidden={copy || undefined}
      className={`mr-3 shrink-0 w-36 h-18 flex items-center justify-center px-4 bg-white rounded-2xl shadow-sm text-center ${copy ? 'marquee-copy' : ''}`}
    >
      {missing ? (
        <span className="text-sm font-bold text-slate-500 leading-snug">{client.name}</span>
      ) : (
        <img
          src={client.logo}
          alt={copy ? '' : client.name}
          onError={() => setMissing(true)}
          className="max-h-10 max-w-full object-contain grayscale opacity-70"
        />
      )}
    </li>
  );
}

export default function ClientMarquee() {
  const [paused, setPaused] = useState(false);
  return (
    <section aria-labelledby="portofolio-judul" className="py-12 md:py-16 bg-[#f3f5f9]">
      <div className="max-w-5xl mx-auto px-5 flex items-center justify-between gap-4">
        <h2 id="portofolio-judul" className="text-2xl md:text-3xl font-extrabold text-slate-800">
          Portofolio dan Pengalaman
        </h2>
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? 'Jalankan logo' : 'Hentikan logo'}
          className="marquee-toggle shrink-0 w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-slate-600 cursor-pointer"
        >
          {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
        </button>
      </div>
      <p className="mt-6 mb-3 text-center text-xs font-semibold text-slate-500">Dipercaya oleh</p>
      {clientRows.map((row, index) => (
        <div key={index} className="marquee">
          <ul
            className={`marquee-track flex w-max py-1.5 ${index % 2 ? 'marquee-reverse' : ''} ${paused ? 'marquee-paused' : ''}`}
          >
            {/* Daftar digandakan supaya putarannya tidak terputus. */}
            {[...row, ...row].map((client, i) => (
              <LogoCard key={`${client.name}-${i}`} client={client} copy={i >= row.length} />
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
