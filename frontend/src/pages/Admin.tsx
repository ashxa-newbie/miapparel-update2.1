import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import Layout from './Layout';
import {
  Article, auth, formatDate, getArticle, listAll, removeArticle, saveArticle, slugify,
} from '../lib/articles';

const empty: Article = { slug: '', judul: '', ringkasan: '', isi: '', sampul: '', terbit: false, tanggal: 0 };
const field = 'w-full border border-gray-300 rounded-xl px-4 py-3 text-base';
const button = 'px-5 py-3 rounded-xl text-sm font-bold cursor-pointer disabled:opacity-50';

/** Perkecil foto di browser supaya muat disimpan di Firestore (batas 1 MB per artikel). */
async function compress(file: File) {
  const bitmap = await createImageBitmap(file);
  let width = Math.min(1200, bitmap.width);
  for (;;) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = Math.round((bitmap.height * width) / bitmap.width);
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const url = canvas.toDataURL('image/jpeg', 0.78);
    if (url.length < 500_000 || width < 400) return url;
    width = Math.round(width * 0.8);
  }
}

export default function Admin() {
  const [user, setUser] = useState<User | null>(null);
  const [items, setItems] = useState<Article[] | null>(null);
  const [form, setForm] = useState<Article>(empty);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const load = () =>
    listAll()
      .then(setItems)
      .catch(() => setMessage('Akun ini bukan admin, atau Firestore belum diatur.'));

  useEffect(() => {
    document.title = 'Admin Artikel - MI Apparel';
    return onAuthStateChanged(auth, (u) => {
      setUser(u);
      setItems(null);
      setMessage('');
      if (u) load();
    });
  }, []);

  const run = async (task: () => Promise<void>) => {
    setBusy(true);
    setMessage('');
    try {
      await task();
    } catch (err) {
      console.error(err);
      setMessage('Gagal. Cek koneksi, lalu pastikan akunmu terdaftar sebagai admin.');
    } finally {
      setBusy(false);
    }
  };

  const save = (terbit: boolean) =>
    run(async () => {
      if (!form.judul.trim() || !form.isi.trim()) {
        setMessage('Judul dan isi wajib diisi.');
        return;
      }
      let slug = form.slug;
      if (!slug) {
        const base = slugify(form.judul);
        slug = base;
        for (let n = 2; await getArticle(slug); n++) slug = `${base}-${n}`;
      }
      const saved = { ...form, slug, terbit, tanggal: form.tanggal || Date.now() };
      await saveArticle(saved);
      setForm(saved);
      await load();
      setMessage(terbit ? 'Artikel sudah terbit.' : 'Draf tersimpan.');
    });

  const pickImage = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) run(async () => {
      const sampul = await compress(file);
      setForm((f) => ({ ...f, sampul }));
    });
  };

  if (!user) {
    return (
      <Layout>
        <h1 className="text-3xl font-extrabold mb-4">Admin Artikel</h1>
        <button
          type="button"
          className={`${button} bg-blue-900 text-white`}
          onClick={() => signInWithPopup(auth, new GoogleAuthProvider()).catch((err) => { console.error(err); setMessage(`Login dibatalkan atau gagal (kode: ${err?.code ?? 'tidak diketahui'}).`); })}
        >
          Masuk dengan Google
        </button>
        <p role="status" className="mt-4 text-sm">{message}</p>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
        <h1 className="text-3xl font-extrabold">Admin Artikel</h1>
        <p className="text-sm text-gray-600">
          {user.email} · <button type="button" className="underline cursor-pointer" onClick={() => signOut(auth)}>Keluar</button>
        </p>
      </div>
      <p role="status" className="mb-4 text-sm font-semibold text-blue-900">{message}</p>

      {items && (
        <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
          <form className="space-y-4" onSubmit={(e: FormEvent) => e.preventDefault()}>
            <label className="block text-sm font-semibold">Judul
              <input className={field} value={form.judul} maxLength={150} onChange={(e) => setForm({ ...form, judul: e.target.value })} />
            </label>
            <label className="block text-sm font-semibold">Ringkasan
              <textarea className={field} rows={2} maxLength={300} value={form.ringkasan} onChange={(e) => setForm({ ...form, ringkasan: e.target.value })} />
            </label>
            <label className="block text-sm font-semibold">Foto sampul
              <input type="file" accept="image/*" className="block mt-1 text-sm" onChange={pickImage} />
            </label>
            {form.sampul && <img src={form.sampul} alt="Pratinjau sampul" className="max-h-56 rounded-xl" />}
            <label className="block text-sm font-semibold">Isi artikel
              <textarea className={field} rows={14} maxLength={50000} value={form.isi} onChange={(e) => setForm({ ...form, isi: e.target.value })} />
              <span className="font-normal text-gray-500">Baris kosong = paragraf baru. Awali dengan "## " untuk subjudul.</span>
            </label>
            <div className="flex flex-wrap gap-3">
              <button type="button" disabled={busy} className={`${button} bg-blue-900 text-white`} onClick={() => save(true)}>Terbitkan</button>
              <button type="button" disabled={busy} className={`${button} border border-gray-300`} onClick={() => save(false)}>Simpan sebagai draf</button>
              <button type="button" disabled={busy} className={button} onClick={() => { setForm(empty); setMessage(''); }}>Artikel baru</button>
            </div>
          </form>

          <aside>
            <h2 className="font-bold mb-3">Daftar artikel</h2>
            {items.length === 0 && <p className="text-sm text-gray-500">Belum ada.</p>}
            <ul className="space-y-3">
              {items.map((a) => (
                <li key={a.slug} className="border border-gray-200 rounded-xl p-3 text-sm">
                  <p className="font-semibold">{a.judul}</p>
                  <p className="text-gray-500">{a.terbit ? 'Terbit' : 'Draf'} · {formatDate(a.tanggal)}</p>
                  <div className="flex gap-4 mt-1">
                    <button type="button" className="underline cursor-pointer" onClick={() => { setForm(a); setMessage(''); }}>Edit</button>
                    <button
                      type="button"
                      className="underline text-red-700 cursor-pointer"
                      onClick={() => window.confirm(`Hapus "${a.judul}"?`) && run(async () => {
                        await removeArticle(a.slug);
                        if (form.slug === a.slug) setForm(empty);
                        await load();
                      })}
                    >
                      Hapus
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      )}
    </Layout>
  );
}
