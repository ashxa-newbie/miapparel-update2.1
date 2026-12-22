import { useEffect, useState } from 'react';
import Layout from './Layout';
import { Article, formatDate, getArticle, listPublished } from '../lib/articles';

function ArticleList() {
  const [items, setItems] = useState<Article[] | null>(null);
  const [failed, setFailed] = useState(false);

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
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {items?.map((a) => (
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

  useEffect(() => {
    getArticle(slug)
      .then((a) => {
        setItem(a);
        if (a) document.title = `${a.judul} - MI Apparel`;
      })
      .catch(() => setItem(null));
  }, [slug]);

  if (item === undefined) return <p className="text-gray-500">Memuat…</p>;
  if (item === null) return <p>Artikel tidak ditemukan. <a href="/artikel" className="text-blue-800 underline">Lihat semua artikel</a></p>;

  return (
    <article className="max-w-2xl mx-auto">
      <p className="text-sm text-gray-500">{formatDate(item.tanggal)}</p>
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 mb-6">{item.judul}</h1>
      {item.sampul && <img src={item.sampul} alt="" className="w-full rounded-2xl mb-8" />}
      {/* Isi ditampilkan sebagai teks biasa (bukan HTML) supaya aman. */}
      {item.isi.split(/\n\s*\n/).map((block, i) =>
        block.startsWith('## ') ? (
          <h2 key={i} className="text-2xl font-bold mt-8 mb-3">{block.slice(3)}</h2>
        ) : (
          <p key={i} className="leading-8 text-gray-800 mb-5 whitespace-pre-line">{block}</p>
        ),
      )}
    </article>
  );
}

export default function Articles() {
  const slug = window.location.pathname.split('/')[2];
  return <Layout>{slug ? <ArticleDetail slug={decodeURIComponent(slug)} /> : <ArticleList />}</Layout>;
}
