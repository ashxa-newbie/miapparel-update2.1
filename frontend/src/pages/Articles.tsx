import { useEffect, useState } from 'react';
import Layout from './Layout';
import ArticleBody from '../components/article/ArticleBody';
import { Article, formatDate, getArticle, listPublished } from '../lib/articles';

function ArticleList() {
  const [items, setItems] = useState<Article[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [category, setCategory] = useState(() => new URLSearchParams(window.location.search).get('kategori') ?? '');

  useEffect(() => {
    document.title = 'Artikel - MI Apparel';
    listPublished().then(setItems).catch(() => setFailed(true));
  }, []);

  return (
    <>
      <h1 className="text-4xl font-extrabold tracking-tight mb-8">Artikel</h1>
      {failed && <p>Artikel belum bisa dimuat. Coba muat ulang halaman.</p>}
      {!failed && !items && <p className="text-gray-500">Memuat…</p>}
      {items?.length === 0 && <p className="text-gray-500">Belum ada artikel.</p>}
      {items && items.some((a) => a.kategori) && (
        <div className="flex flex-wrap gap-2 mb-6">
          {['', ...new Set(items.map((a) => a.kategori).filter((c): c is string => Boolean(c)))].map((c) => (
            <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className={`px-4 py-2 rounded-full text-sm font-semibold cursor-pointer ${category === c ? 'bg-blue-900 text-white' : 'bg-gray-100'}`}>
              {c || 'Semua'}
            </button>
          ))}
        </div>
      )}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {items?.filter((a) => !category || a.kategori === category).map((a) => (
          <a key={a.slug} href={`/artikel/${a.slug}`} className="group">
            {a.sampul && (
              <img src={a.sampul} alt="" className="aspect-[4/3] w-full object-cover rounded-2xl mb-3" />
            )}
            <p className="text-xs text-gray-500">{formatDate(a.tanggal)}</p>
            <h2 className="text-lg font-bold mt-1 group-hover:text-blue-800">{a.judul}</h2>
            <p className="text-sm text-gray-600 mt-1 line-clamp-3">{a.ringkasan}</p>
          </a>
        ))}
      </div>
    </>
  );
}

function ArticleDetail({ slug }: { slug: string }) {
  const [item, setItem] = useState<Article | null | undefined>(undefined);

  const [related, setRelated] = useState<Article[]>([]);

  useEffect(() => {
    getArticle(slug)
      .then((a) => {
        setItem(a);
        if (!a) return;
        document.title = `${a.seoJudul || a.judul} - MI Apparel`;
        document.querySelector('meta[name="description"]')?.setAttribute('content', a.seoDeskripsi || a.ringkasan);
        if (a.canonical) {
          const link = document.head.appendChild(document.createElement('link'));
          link.rel = 'canonical';
          link.href = a.canonical;
        }
        listPublished()
          .then((all) => {
            const others = all.filter((o) => o.slug !== a.slug);
            const same = others.filter((o) => a.kategori && o.kategori === a.kategori);
            setRelated([...same, ...others.filter((o) => !same.includes(o))].slice(0, 3));
          })
          .catch(() => {});
      })
      .catch(() => setItem(null));
  }, [slug]);

  if (item === undefined) return <p className="text-gray-500">Memuat…</p>;
  if (item === null) return <p>Artikel tidak ditemukan. <a href="/artikel" className="text-blue-800 underline">Lihat semua artikel</a></p>;

  return (
    <article className="max-w-2xl mx-auto">
      <p className="text-sm text-gray-500">{formatDate(item.tanggal)}</p>
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 mb-6">{item.judul}</h1>
      {item.sampul && <img src={item.sampul} alt={item.altSampul || ''} className="w-full rounded-2xl mb-8" />}
      <ArticleBody article={item} />
      {Boolean(item.penulis || item.tag?.length) && (
        <p className="text-sm text-gray-500 mt-8">
          {item.penulis && <>Ditulis oleh {item.penulis}. </>}
          {item.tag?.map((t) => `#${t}`).join(' ')}
        </p>
      )}
      {related.length > 0 && (
        <section className="mt-12 border-t border-gray-100 pt-6">
          <h2 className="font-bold mb-3">Artikel lainnya</h2>
          <ul className="space-y-2">
            {related.map((r) => (
              <li key={r.slug}><a className="text-blue-800 hover:underline" href={`/artikel/${r.slug}`}>{r.judul}</a></li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}

export default function Articles() {
  const slug = window.location.pathname.split('/')[2];
  return <Layout>{slug ? <ArticleDetail slug={decodeURIComponent(slug)} /> : <ArticleList />}</Layout>;
}
