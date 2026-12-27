import { useRef, type ChangeEvent } from 'react';
import { EditorContent, useEditor, useEditorState } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import TextAlign from '@tiptap/extension-text-align';
import Image from '@tiptap/extension-image';
import { storeImage, STORAGE_WARNING } from '../../lib/upload';

type Props = {
  initial: object;
  onChange: (json: string, text: string) => void;
  onError: (message: string) => void;
};

const area =
  'min-h-72 px-4 py-3 outline-none [&_h1]:text-3xl [&_h1]:font-bold [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:text-xl [&_h3]:font-bold ' +
  '[&_p]:my-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_blockquote]:bg-gray-50 [&_blockquote]:italic [&_blockquote]:px-4 ' +
  '[&_a]:text-blue-800 [&_a]:underline [&_img]:rounded-xl [&_img]:my-3 [&_hr]:my-6';

export default function Editor({ initial, onChange, onError }: Props) {
  const fileInput = useRef<HTMLInputElement>(null);
  const editor = useEditor({
    extensions: [
      StarterKit.configure({ link: { openOnClick: false, defaultProtocol: 'https' } }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Image.configure({ allowBase64: true }),
    ],
    content: initial,
    editorProps: { attributes: { class: area, 'aria-label': 'Isi artikel' } },
    onUpdate: ({ editor: e }) => onChange(JSON.stringify(e.getJSON()), e.getText({ blockSeparator: '\n\n' })),
  });

  const on = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      h1: e?.isActive('heading', { level: 1 }), h2: e?.isActive('heading', { level: 2 }), h3: e?.isActive('heading', { level: 3 }),
      p: e?.isActive('paragraph'), bold: e?.isActive('bold'), italic: e?.isActive('italic'), underline: e?.isActive('underline'),
      ul: e?.isActive('bulletList'), ol: e?.isActive('orderedList'), quote: e?.isActive('blockquote'), link: e?.isActive('link'),
      left: e?.isActive({ textAlign: 'left' }), center: e?.isActive({ textAlign: 'center' }), right: e?.isActive({ textAlign: 'right' }),
    }),
  });

  if (!editor) return null;
  const chain = () => editor.chain().focus();

  const setLink = () => {
    const url = window.prompt('Alamat link (kosongkan untuk menghapus)', editor.getAttributes('link').href ?? 'https://');
    if (url === null) return;
    if (!url.trim() || url === 'https://') chain().extendMarkRange('link').unsetLink().run();
    else chain().extendMarkRange('link').setLink({ href: url.trim() }).run();
  };

  const addImage = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const { url: src, stored } = await storeImage(file, 'articles/content', 1600, 180_000);
      if (!stored) onError(STORAGE_WARNING);
      const alt = window.prompt('Deskripsi gambar (alt text)') ?? '';
      const title = window.prompt('Keterangan di bawah gambar (boleh kosong)') ?? '';
      chain().setImage({ src, alt, title }).run();
    } catch {
      onError('Gambar tidak bisa dibaca. Gunakan file JPG atau PNG.');
    }
  };

  const tools: [string, () => unknown, boolean?][] = [
    ['H1', () => chain().toggleHeading({ level: 1 }).run(), on?.h1],
    ['H2', () => chain().toggleHeading({ level: 2 }).run(), on?.h2],
    ['H3', () => chain().toggleHeading({ level: 3 }).run(), on?.h3],
    ['Paragraf', () => chain().setParagraph().run(), on?.p],
    ['Tebal', () => chain().toggleBold().run(), on?.bold],
    ['Miring', () => chain().toggleItalic().run(), on?.italic],
    ['Garis bawah', () => chain().toggleUnderline().run(), on?.underline],
    ['• Daftar', () => chain().toggleBulletList().run(), on?.ul],
    ['1. Daftar', () => chain().toggleOrderedList().run(), on?.ol],
    ['Kutipan', () => chain().toggleBlockquote().run(), on?.quote],
    ['Link', setLink, on?.link],
    ['Gambar', () => fileInput.current?.click()],
    ['Kiri', () => chain().setTextAlign('left').run(), on?.left],
    ['Tengah', () => chain().setTextAlign('center').run(), on?.center],
    ['Kanan', () => chain().setTextAlign('right').run(), on?.right],
    ['Pemisah', () => chain().setHorizontalRule().run()],
    ['Urungkan', () => chain().undo().run()],
    ['Ulangi', () => chain().redo().run()],
  ];

  return (
    <div className="border border-gray-300 rounded-xl">
      <div role="toolbar" aria-label="Format teks" className="flex flex-wrap gap-1 p-2 border-b border-gray-200 sticky top-0 bg-white rounded-t-xl z-10">
        {tools.map(([label, action, active]) => (
          <button
            key={label}
            type="button"
            aria-pressed={Boolean(active)}
            onClick={action}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${active ? 'bg-blue-900 text-white' : 'hover:bg-gray-100'}`}
          >
            {label}
          </button>
        ))}
        <input ref={fileInput} type="file" accept="image/*" className="hidden" onChange={addImage} />
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
