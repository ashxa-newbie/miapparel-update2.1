import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { ArrowLeft, Archive, Eye, EyeOff, Image as ImageIcon, Pencil, Plus, Search, Trash2 } from 'lucide-react';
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
const field = 'w-full min-h-[44px] border border-gray-300 rounded-xl px-4 py-2.5 text-base bg-white focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900';
const button = 'inline-flex items-center justify-center gap-2 min-h-[44px] px-4 sm:px-5 py-2.5 rounded-xl text-sm font-bold cursor-pointer disabled:opacity-50 transition-colors';

const STATUS_META: Record<Status, { label: string; className: string }> = {
  terbit: {
    label: 'Terbit',
    className: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  },
  draf: {
    label: 'Draf',
    className: 'bg-amber-50 text-amber-800 border border-amber-200',
  },
  arsip: {
    label: 'Arsip',
    className: 'bg-slate-100 text-slate-700 border border-slate-200',
  },
};

function StatusBadge({ status }: { status: Status }) {
  const meta = STATUS_META[status];
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold whitespace-nowrap ${meta.className}`}>
      {meta.label}
    </span>
  );
}

export default function Admin() {
  const [user, setUser] = useState<User | null>(null);
  const [items, setItems] = useState<Article[] | null>(null);
  const [view, setView] = useState<'list' | 'editor'>('list');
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
      setView('list');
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

  const openEditor = (a: Article) => {
    setForm({ ...empty, ...a });
    setTagText((a.tag ?? []).join(', '));
    setNewSlug('');
    setPreview(false);
    setMessage('');
    setVersion((v) => v + 1);
    setView('editor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const backToList = () => {
    setPreview(false);
    setMessage('');
    setView('list');
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
    if (file) {
      run(async () => {
        const { url: sampul, stored } = await storeImage(file, 'articles/featured', 1600, 400_000);
        setForm((f) => ({ ...f, sampul }));
        if (!stored) setMessage(STORAGE_WARNING);
      });
    }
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
  const visibleItems = found.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  const text = (
    key: 'penulis' | 'kategori' | 'seoJudul' | 'kataKunci' | 'canonical' | 'altSampul',
    label: string,
    max: number,
  ) => (
    <label className="block text-sm font-semibold text-gray-800">
      <span className="block mb-1.5">{label}</span>
      <input
        className={field}
        value={form[key] ?? ''}
        maxLength={max}
        list={key === 'kategori' ? 'kategori' : undefined}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
      />
    </label>
  );

  if (!user) {
    return (
      <Layout>
        <div className="max-w-md py-8">
          <h1 className="text-3xl font-extrabold mb-3">Admin Artikel</h1>
          <p className="text-sm text-gray-600 mb-6">
            Masuk dengan akun Google admin untuk menulis dan mengelola artikel MI Apparel.
          </p>
          <button
            type="button"
            className={`${button} bg-blue-900 hover:bg-blue-800 text-white`}
            onClick={() =>
              signInWithPopup(auth, new GoogleAuthProvider()).catch((err) => {
                console.error(err);
                setMessage(`Login dibatalkan atau gagal (kode: ${err?.code ?? 'tidak diketahui'}).`);
              })
            }
          >
            Masuk dengan Google
          </button>
          {message && (
            <p role="status" className="mt-4 text-sm font-medium text-red-700">
              {message}
            </p>
          )}
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Baris akun */}
      <div className="flex flex-wrap justify-between items-center gap-3 pb-5 mb-6 border-b border-gray-100">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900">
            {view === 'list' ? 'Daftar Artikel' : form.slug ? 'Edit Artikel' : 'Tulis Artikel'}
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 truncate mt-0.5">{user.email}</p>
        </div>
        <button
          type="button"
          className="text-sm font-semibold text-gray-600 hover:text-gray-900 underline min-h-[44px] px-2 cursor-pointer"
          onClick={() => signOut(auth)}
        >
          Keluar
        </button>
      </div>

      {message && (
        <div
          role="status"
          className="mb-5 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-900"
        >
          {message}
        </div>
      )}

      {!items && !message && (
        <p className="text-sm text-gray-500 py-8">Memuat daftar artikel…</p>
      )}

      {/* === LAYAR 1: DAFTAR ARTIKEL === */}
      {items && view === 'list' && (
        <section aria-label="Daftar artikel" className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-sm text-gray-600">
              Menampilkan <span className="font-bold text-gray-900">{found.length}</span> dari {items.length} artikel
            </p>
            <button
              type="button"
              onClick={() => openEditor(empty)}
              className={`${button} bg-blue-900 hover:bg-blue-800 text-white w-full sm:w-auto shadow-xs`}
            >
              <Plus className="w-4 h-4" />
              <span>Artikel Baru</span>
            </button>
          </div>

          {/* Pencarian & Filter */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-gray-50 p-3 sm:p-4 rounded-2xl border border-gray-200/80">
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                aria-label="Cari judul"
                placeholder="Cari judul artikel…"
                className={`${field} pl-10`}
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
              />
            </div>
            <select
              aria-label="Filter status"
              className={field}
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as Status | '');
                setPage(1);
              }}
            >
              <option value="">Semua status</option>
              <option value="draf">Draf</option>
              <option value="terbit">Terbit</option>
              <option value="arsip">Arsip</option>
            </select>
            <select
              aria-label="Filter kategori"
              className={field}
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value);
                setPage(1);
              }}
            >
              <option value="">Semua kategori</option>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Daftar Kartu Artikel */}
          {found.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50/60 px-6 py-12 text-center">
              <p className="text-sm font-semibold text-gray-700 mb-1">
                {items.length ? 'Tidak ada artikel yang cocok dengan filter.' : 'Belum ada artikel.'}
              </p>
              <p className="text-xs text-gray-500 mb-5">
                {items.length
                  ? 'Coba ubah kata kunci pencarian atau filter status/kategori.'
                  : 'Mulai tulis artikel pertama Anda sekarang.'}
              </p>
              {!items.length && (
                <button
                  type="button"
                  onClick={() => openEditor(empty)}
                  className={`${button} bg-blue-900 hover:bg-blue-800 text-white`}
                >
                  <Plus className="w-4 h-4" />
                  <span>Artikel Baru</span>
                </button>
              )}
            </div>
          ) : (
            <ul className="space-y-3">
              {visibleItems.map((a) => {
                const status = statusOf(a);
                return (
                  <li
                    key={a.slug}
                    className="rounded-2xl border border-gray-200 bg-white p-3.5 sm:p-4 hover:border-blue-300 transition-colors flex flex-col sm:flex-row sm:items-center gap-4"
                  >
                    <div className="flex items-start gap-3.5 min-w-0 flex-1">
                      {/* Foto kecil */}
                      <div className="w-20 h-16 sm:w-24 sm:h-[72px] rounded-xl overflow-hidden bg-gray-100 border border-gray-200/70 shrink-0 flex items-center justify-center">
                        {a.sampul ? (
                          <img
                            src={a.sampul}
                            alt={a.altSampul || a.judul}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <ImageIcon className="w-5 h-5 text-gray-400" aria-hidden="true" />
                        )}
                      </div>

                      {/* Info Artikel */}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <StatusBadge status={status} />
                          {a.kategori && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-800 max-w-full truncate">
                              {a.kategori}
                            </span>
                          )}
                        </div>
                        <h2 className="text-base font-bold text-gray-900 leading-snug line-clamp-2">
                          {a.judul}
                        </h2>
                        <p className="text-xs text-gray-500 mt-1">{formatDate(a.tanggal)}</p>
                      </div>
                    </div>

                    {/* Aksi Edit & Hapus */}
                    <div className="flex items-center gap-2 pt-3 border-t border-gray-100 sm:pt-0 sm:border-t-0 shrink-0">
                      <button
                        type="button"
                        onClick={() => openEditor(a)}
                        className="inline-flex items-center justify-center gap-1.5 flex-1 sm:flex-initial min-h-[42px] px-4 rounded-xl border border-gray-300 hover:bg-gray-50 text-sm font-semibold text-gray-800 cursor-pointer transition-colors"
                      >
                        <Pencil className="w-4 h-4" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() =>
                          window.confirm(`Hapus "${a.judul}"?`) &&
                          run(async () => {
                            await removeArticle(a.slug);
                            if (form.slug === a.slug) setForm(empty);
                            await load();
                          })
                        }
                        className="inline-flex items-center justify-center gap-1.5 flex-1 sm:flex-initial min-h-[42px] px-4 rounded-xl border border-red-200 bg-red-50/60 hover:bg-red-100 text-sm font-semibold text-red-700 cursor-pointer disabled:opacity-50 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Hapus</span>
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}

          {/* Paginasi */}
          {pages > 1 && (
            <div className="flex items-center justify-between pt-2 text-sm">
              <button
                type="button"
                className="min-h-[42px] px-4 rounded-xl border border-gray-300 font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                disabled={current === 1}
                onClick={() => setPage(current - 1)}
              >
                Sebelumnya
              </button>
              <span className="font-semibold text-gray-600 tabular-nums">
                Halaman {current} / {pages}
              </span>
              <button
                type="button"
                className="min-h-[42px] px-4 rounded-xl border border-gray-300 font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                disabled={current === pages}
                onClick={() => setPage(current + 1)}
              >
                Berikutnya
              </button>
            </div>
          )}
        </section>
      )}

      {/* === LAYAR 2: TULIS / EDIT ARTIKEL === */}
      {items && view === 'editor' && (
        <section aria-label="Form tulis atau edit artikel" className="pb-28 sm:pb-24">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <button
              type="button"
              onClick={backToList}
              className="inline-flex items-center gap-2 min-h-[42px] px-3.5 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 text-sm font-semibold text-gray-700 cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Kembali ke Daftar</span>
            </button>
            <div className="flex items-center gap-2">
              {form.slug ? (
                <StatusBadge status={statusOf(form)} />
              ) : (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-800 border border-blue-200">
                  Artikel Baru
                </span>
              )}
              {form.slug && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => save('arsip')}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded-xl border border-gray-300 hover:bg-gray-50 text-xs font-semibold text-gray-700 cursor-pointer disabled:opacity-50"
                >
                  <Archive className="w-3.5 h-3.5" />
                  <span>Arsipkan</span>
                </button>
              )}
            </div>
          </div>

          <form className="space-y-6" onSubmit={(e: FormEvent) => e.preventDefault()}>
            {/* 1. Judul */}
            <label className="block text-sm font-semibold text-gray-800">
              <span className="block mb-1.5">Judul</span>
              <input
                className={`${field} text-base sm:text-lg font-semibold`}
                placeholder="Tulis judul artikel yang jelas dan menarik…"
                value={form.judul}
                maxLength={150}
                onChange={(e) => setForm({ ...form, judul: e.target.value })}
              />
            </label>

            {/* 2. Foto sampul */}
            <div className="rounded-2xl border border-gray-200 bg-gray-50/50 p-4 space-y-3">
              <label className="block text-sm font-semibold text-gray-800">
                <span className="block mb-1.5">Foto sampul</span>
                <input
                  type="file"
                  accept="image/*"
                  className="block w-full text-sm text-gray-600 file:mr-3 file:min-h-[40px] file:px-4 file:rounded-xl file:border file:border-gray-300 file:bg-white file:text-sm file:font-semibold file:text-gray-800 file:cursor-pointer hover:file:bg-gray-50"
                  onChange={pickImage}
                />
              </label>
              {form.sampul && (
                <img
                  src={form.sampul}
                  alt={form.altSampul || 'Pratinjau sampul'}
                  className="max-h-60 w-auto rounded-xl border border-gray-200 object-cover"
                />
              )}
              {text('altSampul', 'Alt text foto sampul', 150)}
            </div>

            {/* 3. Ringkasan */}
            <label className="block text-sm font-semibold text-gray-800">
              <span className="block mb-1.5">Ringkasan</span>
              <textarea
                className={field}
                rows={3}
                maxLength={300}
                placeholder="Ringkasan singkat yang tampil di daftar artikel dan hasil pencarian…"
                value={form.ringkasan}
                onChange={(e) => setForm({ ...form, ringkasan: e.target.value })}
              />
            </label>

            {/* 4. Isi */}
            <div>
              <p className="text-sm font-semibold text-gray-800 mb-1.5">Isi artikel</p>
              <Editor
                key={version}
                initial={toDoc(form)}
                onChange={(konten, isi) => setForm((f) => ({ ...f, konten, isi }))}
                onError={setMessage}
              />
            </div>

            {/* 5. Kategori & Tag */}
            <div className="rounded-2xl border border-gray-200 bg-white p-4 space-y-4">
              <h2 className="text-sm font-bold text-gray-900">Kategori &amp; Tag</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {text('kategori', 'Kategori', 60)}
                <label className="block text-sm font-semibold text-gray-800">
                  <span className="block mb-1.5">Tag (pisahkan dengan koma)</span>
                  <input
                    className={field}
                    value={tagText}
                    maxLength={200}
                    placeholder="misal: jersey, sublim, tips"
                    onChange={(e) => setTagText(e.target.value)}
                  />
                </label>
                {text('penulis', 'Penulis', 80)}
                {!form.slug && (
                  <label className="block text-sm font-semibold text-gray-800">
                    <span className="block mb-1.5">Slug (alamat artikel, boleh kosong)</span>
                    <input
                      className={field}
                      value={newSlug}
                      maxLength={80}
                      placeholder="otomatis-dari-judul"
                      onChange={(e) => setNewSlug(e.target.value)}
                    />
                  </label>
                )}
              </div>
              <datalist id="kategori">
                {categories.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </div>

            {/* 6. SEO */}
            <details className="border border-gray-200 rounded-2xl p-4 bg-white">
              <summary className="font-bold text-sm text-gray-900 cursor-pointer py-1 select-none">
                Pengaturan SEO
              </summary>
              <div className="space-y-4 mt-4 pt-4 border-t border-gray-100">
                {text('seoJudul', 'Judul SEO', 70)}
                <label className="block text-sm font-semibold text-gray-800">
                  <span className="block mb-1.5">Deskripsi SEO</span>
                  <textarea
                    className={field}
                    rows={2}
                    maxLength={160}
                    value={form.seoDeskripsi ?? ''}
                    onChange={(e) => setForm({ ...form, seoDeskripsi: e.target.value })}
                  />
                </label>
                {text('kataKunci', 'Kata kunci utama', 80)}
                {text('canonical', 'Canonical URL', 200)}
              </div>
            </details>

            {/* Pratinjau */}
            {preview && (
              <section aria-label="Pratinjau" className="border border-blue-200 bg-white rounded-2xl p-5 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-800 mb-3">
                  Pratinjau Artikel
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">{form.judul || 'Tanpa Judul'}</h2>
                {form.sampul && (
                  <img
                    src={form.sampul}
                    alt={form.altSampul || ''}
                    className="w-full rounded-2xl mb-6"
                  />
                )}
                <ArticleBody article={form} />
              </section>
            )}

            {/* Bilah tombol selalu terlihat (sticky bottom) */}
            <div className="sticky bottom-0 z-20 -mx-5 px-5 py-3 bg-white/95 backdrop-blur border-t border-gray-200 shadow-[0_-4px_16px_rgba(15,23,42,0.06)]">
              <div className="max-w-5xl mx-auto grid grid-cols-3 sm:flex sm:flex-wrap sm:items-center sm:justify-end gap-2 sm:gap-3">
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => save('draf')}
                  className={`${button} border border-gray-300 bg-white hover:bg-gray-50 text-gray-800 px-3 sm:px-5 text-xs sm:text-sm`}
                >
                  Simpan Draf
                </button>
                <button
                  type="button"
                  onClick={() => setPreview((p) => !p)}
                  className={`${button} border border-gray-300 bg-white hover:bg-gray-50 text-gray-800 px-3 sm:px-5 text-xs sm:text-sm`}
                >
                  {preview ? <EyeOff className="w-4 h-4 shrink-0" /> : <Eye className="w-4 h-4 shrink-0" />}
                  <span>{preview ? 'Tutup' : 'Pratinjau'}</span>
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => save('terbit')}
                  className={`${button} bg-blue-900 hover:bg-blue-800 text-white px-3 sm:px-5 text-xs sm:text-sm`}
                >
                  Terbitkan
                </button>
              </div>
            </div>
          </form>
        </section>
      )}
    </Layout>
  );
}
