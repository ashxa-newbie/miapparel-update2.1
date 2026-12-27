import { useEffect, useState } from 'react';
import { Check, Image as ImageIcon, Share2 } from 'lucide-react';
import Layout from './Layout';
import ArticleBody from '../components/article/ArticleBody';
import { useAppConfig } from '../contexts/ConfigContext';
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

const INSTAGRAM_URL =
  'https://www.instagram.com/mayapadaindustri?utm_source=ig_web_button_share_sheet&knvt=ZDNlZDc0MzIxNw==';

function ShareArticle({ title, url }: { title: string; url: string }) {
  const { config } = useAppConfig();
  const [copied, setCopied] = useState(false);
  const encodedText = encodeURIComponent(`${title}\n${url}`);
  const tiktokHandle = config?.tiktok || '@miapparelofficial';
  const tiktokUrl = `https://www.tiktok.com/${tiktokHandle.startsWith('@') ? tiktokHandle : `@${tiktokHandle}`}`;

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // Pengguna membatalkan atau share gagal — tidak perlu error
        return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      /* browser memblokir clipboard */
    }
  };

  const circleBtn =
    'w-11 h-11 rounded-full border border-indigo-950/60 bg-white text-indigo-950 hover:bg-indigo-950 hover:text-white flex items-center justify-center transition-colors cursor-pointer';

  return (
    <section aria-label="Bagikan Artikel Ini" className="mt-10 pt-8 border-t border-gray-100 text-center">
      <h2 className="text-base sm:text-lg font-bold text-gray-800 mb-4">
        Bagikan Artikel Ini
      </h2>
      <div className="flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => void handleNativeShare()}
          title={copied ? 'Link disalin!' : 'Bagikan atau salin link'}
          aria-label="Bagikan atau salin link artikel"
          className={circleBtn}
        >
          {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
        </button>

        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          title="Instagram MI Apparel"
          aria-label="Instagram MI Apparel"
          className={circleBtn}
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
          </svg>
        </a>

        <a
          href={tiktokUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="TikTok MI Apparel"
          aria-label="TikTok MI Apparel"
          className={circleBtn}
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
            <path d="M16.5 3h-2.6v11.1a2.4 2.4 0 1 1-1.7-2.3V9.1a5.1 5.1 0 1 0 4.3 5V8.6a6.9 6.9 0 0 0 4 1.3V7.3a4.2 4.2 0 0 1-4-4.3Z" />
          </svg>
        </a>

        <a
          href={`https://wa.me/?text=${encodedText}`}
          target="_blank"
          rel="noopener noreferrer"
          title="Bagikan ke WhatsApp"
          aria-label="Bagikan ke WhatsApp"
          className={circleBtn}
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2a9.94 9.94 0 0 0-8.6 14.9L2 22l5.25-1.38A9.94 9.94 0 1 0 12.04 2Zm0 18.18a8.24 8.24 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31A8.24 8.24 0 1 1 12.04 20.18Zm4.52-6.17c-.25-.12-1.47-.72-1.7-.8-.22-.09-.39-.13-.55.12-.17.25-.64.8-.78.97-.15.17-.29.19-.54.06-.25-.12-1.05-.38-2-1.23a7.4 7.4 0 0 1-1.38-1.72c-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.55-1.34-.76-1.83-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.66.31-.22.25-.86.84-.86 2.06 0 1.21.88 2.38 1 2.55.13.16 1.74 2.66 4.22 3.73.59.25 1.05.4 1.4.52.6.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.07-.1-.23-.17-.48-.29Z" />
          </svg>
        </a>
      </div>
      {copied && (
        <p role="status" className="text-xs font-semibold text-emerald-700 mt-3">
          Link artikel berhasil disalin!
        </p>
      )}
    </section>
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
      <ShareArticle
        title={item.judul}
        url={item.canonical || window.location.href}
      />
      {related.length > 0 && (
        <section className="mt-12 border-t border-gray-100 pt-8">
          <h2 className="text-lg font-extrabold text-gray-900 mb-4">Artikel lainnya</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((r) => (
              <a
                key={r.slug}
                href={`/artikel/${r.slug}`}
                className="group flex flex-col bg-white border border-gray-200 hover:border-blue-400 hover:shadow-md rounded-2xl overflow-hidden transition-all"
              >
                <div className="aspect-square w-full bg-gray-100 overflow-hidden flex items-center justify-center">
                  {r.sampul ? (
                    <img
                      src={r.sampul}
                      alt={r.altSampul || r.judul}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <ImageIcon className="w-8 h-8 text-gray-300" aria-hidden="true" />
                  )}
                </div>
                <div className="p-3.5 flex flex-col flex-1">
                  {r.kategori && (
                    <span className="text-[11px] font-semibold text-blue-800 mb-1 truncate">
                      {r.kategori}
                    </span>
                  )}
                  <h3 className="text-sm font-bold text-gray-900 leading-snug line-clamp-2 group-hover:text-blue-800 transition-colors">
                    {r.judul}
                  </h3>
                  <p className="text-xs text-gray-500 mt-auto pt-2">{formatDate(r.tanggal)}</p>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

export default function Articles() {
  const slug = window.location.pathname.split('/')[2];
  return <Layout showFooter>{slug ? <ArticleDetail slug={decodeURIComponent(slug)} /> : <ArticleList />}</Layout>;
}
