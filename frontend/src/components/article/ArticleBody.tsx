import type { ReactNode } from 'react';
import type { Article } from '../../lib/articles';

type Node = {
  type?: string;
  text?: string;
  attrs?: Record<string, any>;
  marks?: { type: string; attrs?: Record<string, any> }[];
  content?: Node[];
};

// Konten dirender sebagai elemen React (tanpa innerHTML), jadi HTML liar tidak bisa dijalankan.
const safeLink = (url: unknown) => (typeof url === 'string' && /^(https?:|mailto:|\/(?!\/))/i.test(url) ? url : undefined);
const safeImage = (url: unknown) => (typeof url === 'string' && /^(https:|data:image\/)/i.test(url) ? url : undefined);

function render(node: Node, key: number): ReactNode {
  const children = node.content?.map(render);
  const align = node.attrs?.textAlign ? { textAlign: node.attrs.textAlign } : undefined;
  switch (node.type) {
    case 'text':
      return (node.marks ?? []).reduce<ReactNode>((out, mark) => {
        if (mark.type === 'bold') return <strong key={key}>{out}</strong>;
        if (mark.type === 'italic') return <em key={key}>{out}</em>;
        if (mark.type === 'underline') return <u key={key}>{out}</u>;
        if (mark.type === 'strike') return <s key={key}>{out}</s>;
        if (mark.type === 'code') return <code key={key}>{out}</code>;
        if (mark.type === 'link') {
          return <a key={key} href={safeLink(mark.attrs?.href)} rel="noopener noreferrer" className="text-blue-800 underline">{out}</a>;
        }
        return out;
      }, node.text);
    case 'paragraph':
      return <p key={key} style={align} className="leading-8 text-gray-800 mb-5">{children}</p>;
    case 'heading': {
      const level = node.attrs?.level;
      // H1 halaman dipakai judul artikel, jadi H1 di isi ditampilkan sebagai H2 besar.
      const Tag = level === 3 ? 'h3' : 'h2';
      const size = level === 1 ? 'text-3xl' : level === 3 ? 'text-xl' : 'text-2xl';
      return <Tag key={key} style={align} className={`${size} font-bold mt-8 mb-3`}>{children}</Tag>;
    }
    case 'bulletList':
      return <ul key={key} className="list-disc pl-6 mb-5">{children}</ul>;
    case 'orderedList':
      return <ol key={key} start={node.attrs?.start} className="list-decimal pl-6 mb-5">{children}</ol>;
    case 'listItem':
      return <li key={key} className="[&>p]:mb-2">{children}</li>;
    case 'blockquote':
      return <blockquote key={key} className="bg-gray-50 rounded-xl px-5 pt-4 italic mb-5">{children}</blockquote>;
    case 'codeBlock':
      return <pre key={key} className="bg-gray-100 rounded-xl p-4 overflow-x-auto mb-5">{children}</pre>;
    case 'horizontalRule':
      return <hr key={key} className="my-8 border-gray-200" />;
    case 'hardBreak':
      return <br key={key} />;
    case 'image':
      return (
        <figure key={key} className="mb-6">
          <img src={safeImage(node.attrs?.src)} alt={node.attrs?.alt ?? ''} className="w-full rounded-2xl" />
          {node.attrs?.title && <figcaption className="text-sm text-gray-500 text-center mt-2">{node.attrs.title}</figcaption>}
        </figure>
      );
    default:
      return <div key={key}>{children}</div>;
  }
}

/** Artikel lama (teks polos) diubah ke bentuk dokumen Tiptap. */
export function toDoc(article: Pick<Article, 'konten' | 'isi'>): Node {
  if (article.konten) {
    try {
      return JSON.parse(article.konten);
    } catch {
      /* pakai teks polos */
    }
  }
  return {
    type: 'doc',
    content: (article.isi || '').split(/\n\s*\n/).filter(Boolean).map((block) =>
      block.startsWith('## ')
        ? { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: block.slice(3) }] }
        : { type: 'paragraph', content: [{ type: 'text', text: block }] },
    ),
  };
}

export default function ArticleBody({ article }: { article: Pick<Article, 'konten' | 'isi'> }) {
  return <div className="whitespace-pre-wrap break-words">{toDoc(article).content?.map(render)}</div>;
}
