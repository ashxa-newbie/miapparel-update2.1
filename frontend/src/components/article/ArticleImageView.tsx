import { NodeViewWrapper, type NodeViewProps } from '@tiptap/react';
import { Pencil, Trash2 } from 'lucide-react';

export interface EditImagePayload {
  pos: number;
  src: string;
  alt: string;
  title: string;
}

const safeImageSrc = (url: unknown) =>
  typeof url === 'string' && /^(https:|data:image\/)/i.test(url) ? url : undefined;

export default function ArticleImageView(props: NodeViewProps) {
  const { node, selected, getPos, deleteNode, extension } = props;
  const src = safeImageSrc(node.attrs?.src);
  const alt = typeof node.attrs?.alt === 'string' ? node.attrs.alt : '';
  const title = typeof node.attrs?.title === 'string' ? node.attrs.title : '';

  const onEditImage = extension.options.onEditImage as
    | ((payload: EditImagePayload) => void)
    | undefined;

  const handleEdit = () => {
    const pos = typeof getPos === 'function' ? getPos() : undefined;
    if (typeof pos === 'number' && src && onEditImage) {
      onEditImage({ pos, src, alt, title });
    }
  };

  return (
    <NodeViewWrapper
      as="figure"
      className={`my-4 rounded-2xl border overflow-hidden bg-gray-50 transition-colors ${
        selected ? 'border-blue-600 ring-2 ring-blue-600/20' : 'border-gray-200'
      }`}
    >
      <div className="bg-gray-100 flex items-center justify-center">
        {src ? (
          <img
            src={src}
            alt={alt}
            className="w-full max-h-[420px] object-contain"
            draggable={false}
          />
        ) : (
          <p className="py-8 px-4 text-xs text-gray-500">Gambar tidak valid atau tidak dapat dimuat.</p>
        )}
      </div>

      {title && (
        <figcaption className="text-xs sm:text-sm text-gray-600 text-center px-3 pt-2.5">
          {title}
        </figcaption>
      )}

      <div
        contentEditable={false}
        className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-t border-gray-200 bg-white"
      >
        <p className="text-xs text-gray-500 truncate min-w-0 flex-1">
          {alt ? (
            <>
              <span className="font-semibold text-gray-700">Alt:</span> {alt}
            </>
          ) : (
            <span className="text-amber-700 font-medium">Belum ada deskripsi gambar (alt text)</span>
          )}
        </p>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleEdit}
            title="Edit deskripsi dan keterangan gambar"
            aria-label="Edit detail gambar"
            className="inline-flex items-center gap-1 min-h-[34px] px-2.5 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 text-xs font-semibold text-gray-800 cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5" />
            <span>Edit</span>
          </button>
          <button
            type="button"
            onClick={() => deleteNode()}
            title="Hapus gambar dari artikel"
            aria-label="Hapus gambar"
            className="inline-flex items-center gap-1 min-h-[34px] px-2.5 rounded-lg border border-red-200 bg-red-50/70 hover:bg-red-100 text-xs font-semibold text-red-700 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Hapus</span>
          </button>
        </div>
      </div>
    </NodeViewWrapper>
  );
}
