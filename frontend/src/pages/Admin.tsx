import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import Layout from './Layout';
import Editor from '../components/article/Editor';
import ArticleBody, { toDoc } from '../components/article/ArticleBody';
import { storeImage, STORAGE_WARNING } from '../lib/upload';
import {
  Article, auth, formatDate, getArticle, listAll, removeArticle, saveArticle, slugify, Status, statusOf,
} from '../lib/articles';

const empty: Article = {
  slug: '', judul: '', ringkasan: '', isi: '', sampul: '', terbit: false, tanggal: 0, konten: '', kategori: '',
  tag: [], penulis: '', arsip: false, seoJudul: '', seoDeskripsi: '', kataKunci: '', canonical: '', altSampul: '', diubah: 0,
};
const PER_PAGE = 8;
const field = 'w-full border border-gray-300 rounded-xl px-4 py-3 text-base';
const button = 'px-5 py-3 rounded-xl text-sm font-bold cursor-pointer disabled:opacity-50';

export default function Admin() {
  const [user, setUser] = useState<User | null>(null);
  const [items, setItems] = useState<Article[] | null>(null);
  const [form, setForm] = useState<Article>(empty);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [version, setVersion] = useState(0); // memuat ulang editor saat ganti artikel
  const [preview, setPreview] = useState(false);
  const [newSlug, setNewSlug] = useState('');
  const [tagText, setTagText] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<Status | ''>('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [page, setPage] = useState(1);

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

  const open = (a: Article) => {
    setForm({ ...empty, ...a });
    setTagText((a.tag ?? []).join(', '));
    setNewSlug('');
    setPreview(false);
    setMessage('');
    setVersion((v) => v + 1);
  };

  const save = (status: Status) =>
    run(async () => {
      if (!form.judul.trim() || (!form.isi.trim() && !form.konten?.includes('"image"'))) {
        setMessage('Judul dan isi wajib diisi.');
        return;
      }
      let slug = form.slug;
      if (!slug) {
        const base = slugify(newSlug || form.judul);
        slug = base;
        for (let n = 2; await getArticle(slug); n++) slug = `${base}-${n}`;
      }
      const saved: Article = {
        ...form,
        slug,
        terbit: status === 'terbit',
        arsip: status === 'arsip',
        tag: tagText.split(',').map((t) => t.trim()).filter(Boolean).slice(0, 10),
        penulis: form.penulis || user?.displayName || '',
        tanggal: form.tanggal || Date.now(),
        diubah: Date.now(),
      };
      if (new Blob([JSON.stringify(saved)]).size > 950_000) {
        setMessage('Artikel terlalu besar. Kurangi jumlah gambar di dalam isi.');
        return;
      }
      await saveArticle(saved);
      setForm(saved);
      await load();
      setMessage({ terbit: 'Artikel sudah terbit.', draf: 'Draf tersimpan.', arsip: 'Artikel diarsipkan.' }[status]);
    });

  const pickImage = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) run(async () => {
      const { url: sampul, stored } = await storeImage(file, 'articles/featured', 1600, 400_000);
      setForm((f) => ({ ...f, sampul }));
      if (!stored) setMessage(STORAGE_WARNING);
    });
  };

  const categories = [...new Set((items ?? []).map((a) => a.kategori).filter(Boolean))] as string[];
  const found = (items ?? []).filter(
    (a) =>
      a.judul.toLowerCase().includes(search.toLowerCase()) &&
      (!statusFilter || statusOf(a) === statusFilter) &&
      (!categoryFilter || a.kategori === categoryFilter),
  );
  const pages = Math.max(1, Math.ceil(found.length / PER_PAGE));
  const current = Math.min(page, pages);
  const text = (key: 'penulis' | 'kategori' | 'seoJudul' | 'kataKunci' | 'canonical' | 'altSampul', label: string, max: number) => (
    <label className="block text-sm font-semibold">{label}
      <input className={field} value={form[key] ?? ''} maxLength={max} list={key === 'kategori' ? 'kategori' : undefined} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
    </label>
  );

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
            <div>
              <p className="text-sm font-semibold mb-1">Isi artikel</p>
              <Editor
                key={version}
                initial={toDoc(form)}
                onChange={(konten, isi) => setForm((f) => ({ ...f, konten, isi }))}
                onError={setMessage}
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {text('kategori', 'Kategori', 60)}
              <label className="block text-sm font-semibold">Tag (pisahkan dengan koma)
                <input className={field} value={tagText} maxLength={200} onChange={(e) => setTagText(e.target.value)} />
              </label>
              {text('penulis', 'Penulis', 80)}
              {text('altSampul', 'Alt text foto sampul', 150)}
              {!form.slug && (
                <label className="block text-sm font-semibold">Slug (alamat artikel, boleh kosong)
                  <input className={field} value={newSlug} maxLength={80} onChange={(e) => setNewSlug(e.target.value)} />
                </label>
              )}
            </div>
            <datalist id="kategori">{categories.map((c) => <option key={c} value={c} />)}</datalist>
            <details className="border border-gray-200 rounded-xl p-4">
              <summary className="font-semibold text-sm cursor-pointer">Pengaturan SEO</summary>
              <div className="space-y-4 mt-4">
                {text('seoJudul', 'Judul SEO', 70)}
                <label className="block text-sm font-semibold">Deskripsi SEO
                  <textarea className={field} rows={2} maxLength={160} value={form.seoDeskripsi ?? ''} onChange={(e) => setForm({ ...form, seoDeskripsi: e.target.value })} />
                </label>
                {text('kataKunci', 'Kata kunci utama', 80)}
                {text('canonical', 'Canonical URL', 200)}
              </div>
            </details>
            <div className="flex flex-wrap gap-3">
              <button type="button" disabled={busy} className={`${button} bg-blue-900 text-white`} onClick={() => save('terbit')}>Terbitkan</button>
              <button type="button" disabled={busy} className={`${button} border border-gray-300`} onClick={() => save('draf')}>Simpan draf</button>
              <button type="button" disabled={busy} className={`${button} border border-gray-300`} onClick={() => save('arsip')}>Arsipkan</button>
              <button type="button" className={`${button} border border-gray-300`} onClick={() => setPreview(!preview)}>{preview ? 'Tutup pratinjau' : 'Pratinjau'}</button>
              <button type="button" disabled={busy} className={button} onClick={() => open(empty)}>Artikel baru</button>
            </div>
            {preview && (
              <section aria-label="Pratinjau" className="border border-gray-200 rounded-2xl p-5">
                <h2 className="text-3xl font-extrabold mb-4">{form.judul}</h2>
                {form.sampul && <img src={form.sampul} alt="" className="w-full rounded-2xl mb-6" />}
                <ArticleBody article={form} />
              </section>
            )}
          </form>

          <aside>
            <h2 className="font-bold mb-3">Daftar artikel</h2>
            <div className="space-y-2 mb-3">
              <input aria-label="Cari judul" placeholder="Cari judul…" className={field} value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
              <select aria-label="Filter status" className={field} value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value as Status | ''); setPage(1); }}>
                <option value="">Semua status</option>
                <option value="draf">Draf</option>
                <option value="terbit">Terbit</option>
                <option value="arsip">Arsip</option>
              </select>
              <select aria-label="Filter kategori" className={field} value={categoryFilter} onChange={(e) => { setCategoryFilter(e.target.value); setPage(1); }}>
                <option value="">Semua kategori</option>
                {categories.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            {found.length === 0 && <p className="text-sm text-gray-500">{items.length ? 'Tidak ada yang cocok.' : 'Belum ada.'}</p>}
            <ul className="space-y-3">
              {found.slice((current - 1) * PER_PAGE, current * PER_PAGE).map((a) => (
                <li key={a.slug} className="border border-gray-200 rounded-xl p-3 text-sm">
                  <p className="font-semibold">{a.judul}</p>
                  <p className="text-gray-500">{{ terbit: 'Terbit', draf: 'Draf', arsip: 'Arsip' }[statusOf(a)]} · {formatDate(a.tanggal)}</p>
                  <div className="flex gap-4 mt-1">
                    <button type="button" className="underline cursor-pointer" onClick={() => open(a)}>Edit</button>
                    <button
                      type="button"
                      className="underline text-red-700 cursor-pointer"
                      onClick={() => window.confirm(`Hapus "${a.judul}"?`) && run(async () => {
                        await removeArticle(a.slug);
                        if (form.slug === a.slug) open(empty);
                        await load();
                      })}
                    >
                      Hapus
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            {pages > 1 && (
              <div className="flex items-center justify-between mt-3 text-sm">
                <button type="button" className="underline disabled:opacity-40" disabled={current === 1} onClick={() => setPage(current - 1)}>Sebelumnya</button>
                <span>{current} / {pages}</span>
                <button type="button" className="underline disabled:opacity-40" disabled={current === pages} onClick={() => setPage(current + 1)}>Berikutnya</button>
              </div>
            )}
          </aside>
        </div>
      )}
    </Layout>
  );
}
