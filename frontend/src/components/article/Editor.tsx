import { useMemo, useRef, useState, type ChangeEvent } from 'react';
import { EditorContent, ReactNodeViewRenderer, useEditor, useEditorState } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import TextAlign from '@tiptap/extension-text-align';
import Image, { type ImageOptions } from '@tiptap/extension-image';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Heading1,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Loader2,
  Minus,
  Pilcrow,
  Quote,
  Redo2,
  Underline,
  Undo2,
  type LucideIcon,
} from 'lucide-react';
import { storeImage, STORAGE_WARNING } from '../../lib/upload';
import ArticleImageView, { type EditImagePayload } from './ArticleImageView';
import { ImageDialog, LinkDialog } from './EditorDialogs';

type Props = {
  initial: object;
  onChange: (json: string, text: string) => void;
  onError: (message: string) => void;
};

type ImageModalState =
  | { mode: 'insert'; src: string; alt: string; title: string; warning?: string }
  | { mode: 'edit'; pos: number; src: string; alt: string; title: string };

type ToolItem = {
  id: string;
  label: string;
  icon: LucideIcon;
  action: () => void;
  active?: boolean;
  disabled?: boolean;
};

const area =
  'min-h-72 px-4 py-3 outline-none [&_h1]:text-3xl [&_h1]:font-bold [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:text-xl [&_h3]:font-bold ' +
  '[&_p]:my-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_blockquote]:bg-gray-50 [&_blockquote]:italic [&_blockquote]:px-4 [&_blockquote]:py-2 [&_blockquote]:rounded-xl ' +
  '[&_a]:text-blue-800 [&_a]:underline [&_hr]:my-6 [&_hr]:border-gray-200';

interface ArticleImageOptions extends ImageOptions {
  onEditImage?: (payload: EditImagePayload) => void;
}

export default function Editor({ initial, onChange, onError }: Props) {
  const fileInput = useRef<HTMLInputElement>(null);
  const editImageRef = useRef<(payload: EditImagePayload) => void>(() => {});
  const [uploadingImage, setUploadingImage] = useState(false);
  const [linkOpen, setLinkOpen] = useState(false);
  const [imageModal, setImageModal] = useState<ImageModalState | null>(null);

  editImageRef.current = (payload) => {
    setImageModal({
      mode: 'edit',
      pos: payload.pos,
      src: payload.src,
      alt: payload.alt,
      title: payload.title,
    });
  };

  const ArticleImageExtension = useMemo(
    () =>
      Image.extend<ArticleImageOptions>({
        addOptions() {
          return {
            ...this.parent?.(),
            inline: false,
            allowBase64: false,
            HTMLAttributes: {},
            resize: false,
            onEditImage: undefined,
          };
        },
        addNodeView() {
          return ReactNodeViewRenderer(ArticleImageView);
        },
      }).configure({
        allowBase64: true,
        onEditImage: (payload: EditImagePayload) => editImageRef.current(payload),
      }),
    [],
  );

  const editor = useEditor({
    extensions: [
      StarterKit.configure({ link: { openOnClick: false, defaultProtocol: 'https' } }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      ArticleImageExtension,
    ],
    content: initial,
    editorProps: { attributes: { class: area, 'aria-label': 'Isi artikel' } },
    onUpdate: ({ editor: e }) => onChange(JSON.stringify(e.getJSON()), e.getText({ blockSeparator: '\n\n' })),
  });

  const on = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      h1: e?.isActive('heading', { level: 1 }),
      h2: e?.isActive('heading', { level: 2 }),
      h3: e?.isActive('heading', { level: 3 }),
      p: e?.isActive('paragraph'),
      bold: e?.isActive('bold'),
      italic: e?.isActive('italic'),
      underline: e?.isActive('underline'),
      ul: e?.isActive('bulletList'),
      ol: e?.isActive('orderedList'),
      quote: e?.isActive('blockquote'),
      link: e?.isActive('link'),
      left: e?.isActive({ textAlign: 'left' }),
      center: e?.isActive({ textAlign: 'center' }),
      right: e?.isActive({ textAlign: 'right' }),
      canUndo: e?.can().undo() ?? false,
      canRedo: e?.can().redo() ?? false,
    }),
  });

  if (!editor) return null;
  const chain = () => editor.chain().focus();

  const handlePickImageFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      onError('File yang dipilih bukan gambar. Gunakan format JPG, PNG, atau WebP.');
      return;
    }

    setUploadingImage(true);
    try {
      const { url: src, stored } = await storeImage(file, 'articles/content', 1600, 180_000);
      if (!stored) onError(STORAGE_WARNING);
      setImageModal({
        mode: 'insert',
        src,
        alt: '',
        title: '',
        warning: stored ? undefined : STORAGE_WARNING,
      });
    } catch {
      onError('Gambar tidak bisa dibaca. Gunakan file JPG atau PNG yang valid.');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSaveLink = (href: string) => {
    chain().extendMarkRange('link').setLink({ href }).run();
    setLinkOpen(false);
  };

  const handleRemoveLink = () => {
    chain().extendMarkRange('link').unsetLink().run();
    setLinkOpen(false);
  };

  const handleSaveImageModal = (alt: string, title: string) => {
    if (!imageModal) return;
    if (imageModal.mode === 'insert') {
      chain().setImage({ src: imageModal.src, alt, title }).run();
    } else {
      editor
        .chain()
        .focus()
        .setNodeSelection(imageModal.pos)
        .updateAttributes('image', { alt, title })
        .run();
    }
    setImageModal(null);
  };

  const handleDeleteImageFromModal = () => {
    if (!imageModal || imageModal.mode !== 'edit') return;
    editor
      .chain()
      .focus()
      .deleteRange({ from: imageModal.pos, to: imageModal.pos + 1 })
      .run();
    setImageModal(null);
  };

  const groups: ToolItem[][] = [
    [
      { id: 'h1', label: 'Judul Besar (H1)', icon: Heading1, action: () => chain().toggleHeading({ level: 1 }).run(), active: on?.h1 },
      { id: 'h2', label: 'Subjudul (H2)', icon: Heading2, action: () => chain().toggleHeading({ level: 2 }).run(), active: on?.h2 },
      { id: 'h3', label: 'Subjudul Kecil (H3)', icon: Heading3, action: () => chain().toggleHeading({ level: 3 }).run(), active: on?.h3 },
      { id: 'p', label: 'Paragraf', icon: Pilcrow, action: () => chain().setParagraph().run(), active: on?.p },
    ],
    [
      { id: 'bold', label: 'Tebal', icon: Bold, action: () => chain().toggleBold().run(), active: on?.bold },
      { id: 'italic', label: 'Miring', icon: Italic, action: () => chain().toggleItalic().run(), active: on?.italic },
      { id: 'underline', label: 'Garis bawah', icon: Underline, action: () => chain().toggleUnderline().run(), active: on?.underline },
    ],
    [
      { id: 'ul', label: 'Daftar poin', icon: List, action: () => chain().toggleBulletList().run(), active: on?.ul },
      { id: 'ol', label: 'Daftar angka', icon: ListOrdered, action: () => chain().toggleOrderedList().run(), active: on?.ol },
      { id: 'quote', label: 'Kutipan', icon: Quote, action: () => chain().toggleBlockquote().run(), active: on?.quote },
    ],
    [
      { id: 'link', label: 'Sisipkan / Edit link', icon: Link2, action: () => setLinkOpen(true), active: on?.link },
      {
        id: 'image',
        label: uploadingImage ? 'Mengunggah gambar…' : 'Sisipkan gambar',
        icon: uploadingImage ? Loader2 : ImagePlus,
        action: () => fileInput.current?.click(),
        disabled: uploadingImage,
      },
      { id: 'hr', label: 'Garis pemisah', icon: Minus, action: () => chain().setHorizontalRule().run() },
    ],
    [
      { id: 'left', label: 'Rata kiri', icon: AlignLeft, action: () => chain().setTextAlign('left').run(), active: on?.left },
      { id: 'center', label: 'Rata tengah', icon: AlignCenter, action: () => chain().setTextAlign('center').run(), active: on?.center },
      { id: 'right', label: 'Rata kanan', icon: AlignRight, action: () => chain().setTextAlign('right').run(), active: on?.right },
    ],
    [
      { id: 'undo', label: 'Urungkan', icon: Undo2, action: () => chain().undo().run(), disabled: !on?.canUndo },
      { id: 'redo', label: 'Ulangi', icon: Redo2, action: () => chain().redo().run(), disabled: !on?.canRedo },
    ],
  ];

  return (
    <div className="border border-gray-300 rounded-2xl bg-white">
      <div
        role="toolbar"
        aria-label="Format teks"
        className="flex flex-wrap items-center gap-1 p-2 border-b border-gray-200 sticky top-0 bg-white/95 backdrop-blur rounded-t-2xl z-10"
      >
        {groups.map((group, groupIndex) => (
          <div key={groupIndex} className="flex items-center gap-0.5">
            {groupIndex > 0 && (
              <span aria-hidden="true" className="w-px h-6 bg-gray-200 mx-1 hidden sm:inline-block" />
            )}
            {group.map((tool) => {
              const Icon = tool.icon;
              const isSpinning = tool.id === 'image' && uploadingImage;
              return (
                <button
                  key={tool.id}
                  type="button"
                  title={tool.label}
                  aria-label={tool.label}
                  aria-pressed={tool.active !== undefined ? Boolean(tool.active) : undefined}
                  disabled={tool.disabled}
                  onClick={tool.action}
                  className={`relative group w-9 h-9 rounded-lg flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                    tool.active
                      ? 'bg-blue-900 text-white'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isSpinning ? 'animate-spin' : ''}`} />
                  <span
                    role="tooltip"
                    className="pointer-events-none hidden sm:block absolute left-1/2 -translate-x-1/2 top-full mt-1.5 whitespace-nowrap rounded-md bg-gray-900 px-2 py-1 text-[11px] font-medium text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 z-30"
                  >
                    {tool.label}
                  </span>
                </button>
              );
            })}
          </div>
        ))}
        <input
          ref={fileInput}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handlePickImageFile}
        />
      </div>

      {uploadingImage && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-50 border-b border-blue-100 text-xs sm:text-sm font-semibold text-blue-900"
        >
          <Loader2 className="w-4 h-4 animate-spin shrink-0" />
          <span>Mengunggah gambar ke server… mohon tunggu sebentar.</span>
        </div>
      )}

      <EditorContent editor={editor} />

      {linkOpen && (
        <LinkDialog
          initialUrl={editor.getAttributes('link').href ?? 'https://'}
          isEditing={Boolean(editor.isActive('link'))}
          onSubmit={handleSaveLink}
          onRemove={handleRemoveLink}
          onClose={() => setLinkOpen(false)}
        />
      )}

      {imageModal && (
        <ImageDialog
          mode={imageModal.mode}
          src={imageModal.src}
          initialAlt={imageModal.alt}
          initialTitle={imageModal.title}
          warning={imageModal.mode === 'insert' ? imageModal.warning : undefined}
          onSubmit={handleSaveImageModal}
          onDelete={imageModal.mode === 'edit' ? handleDeleteImageFromModal : undefined}
          onClose={() => setImageModal(null)}
        />
      )}
    </div>
  );
}
