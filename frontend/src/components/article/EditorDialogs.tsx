import { useEffect, useState, type FormEvent } from 'react';
import { Trash2, X } from 'lucide-react';

const inputClass =
  'w-full min-h-[44px] border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm sm:text-base text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900';

const btnClass =
  'inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl text-sm font-bold cursor-pointer disabled:opacity-50 transition-colors';

function ModalFrame({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-gray-200 overflow-hidden">
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-gray-100">
          <h3 className="text-base font-extrabold text-gray-900">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-gray-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

function isValidLinkUrl(raw: string): boolean {
  return /^(https?:\/\/|mailto:|\/(?!\/))/i.test(raw);
}

export function LinkDialog({
  initialUrl,
  isEditing,
  onSubmit,
  onRemove,
  onClose,
}: {
  initialUrl: string;
  isEditing: boolean;
  onSubmit: (url: string) => void;
  onRemove: () => void;
  onClose: () => void;
}) {
  const [url, setUrl] = useState(initialUrl || 'https://');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = url.trim();
    if (!trimmed || trimmed === 'https://') {
      setError('Masukkan alamat link terlebih dahulu, atau klik Hapus Link.');
      return;
    }
    const normalized =
      /^(https?:\/\/|mailto:|\/)/i.test(trimmed) ? trimmed : `https://${trimmed}`;
    if (!isValidLinkUrl(normalized)) {
      setError('Format alamat link tidak valid. Gunakan https://, http://, atau mailto:.');
      return;
    }
    onSubmit(normalized);
  };

  return (
    <ModalFrame title={isEditing ? 'Edit Link' : 'Tambah Link'} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block text-sm font-semibold text-gray-800">
          <span className="block mb-1.5">Alamat link (URL)</span>
          <input
            type="text"
            autoFocus
            className={inputClass}
            value={url}
            placeholder="https://contoh.com"
            onChange={(e) => {
              setUrl(e.target.value);
              if (error) setError('');
            }}
          />
        </label>
        {error && <p className="text-xs font-semibold text-red-700">{error}</p>}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
          <div>
            {isEditing && (
              <button
                type="button"
                onClick={onRemove}
                className={`${btnClass} border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 px-3`}
              >
                <Trash2 className="w-4 h-4" />
                <span>Hapus</span>
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className={`${btnClass} border border-gray-300 bg-white hover:bg-gray-50 text-gray-700`}
            >
              Batal
            </button>
            <button
              type="submit"
              className={`${btnClass} bg-blue-900 hover:bg-blue-800 text-white`}
            >
              Simpan Link
            </button>
          </div>
        </div>
      </form>
    </ModalFrame>
  );
}

export function ImageDialog({
  mode,
  src,
  initialAlt,
  initialTitle,
  warning,
  onSubmit,
  onDelete,
  onClose,
}: {
  mode: 'insert' | 'edit';
  src: string;
  initialAlt: string;
  initialTitle: string;
  warning?: string;
  onSubmit: (alt: string, title: string) => void;
  onDelete?: () => void;
  onClose: () => void;
}) {
  const [alt, setAlt] = useState(initialAlt);
  const [title, setTitle] = useState(initialTitle);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(alt.trim(), title.trim());
  };

  return (
    <ModalFrame
      title={mode === 'insert' ? 'Detail Gambar Baru' : 'Edit Detail Gambar'}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="rounded-xl overflow-hidden bg-gray-100 border border-gray-200 max-h-48 flex items-center justify-center">
          <img
            src={src}
            alt={alt || 'Pratinjau gambar'}
            className="max-h-48 w-full object-contain"
          />
        </div>

        {warning && (
          <p className="text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
            {warning}
          </p>
        )}

        <label className="block text-sm font-semibold text-gray-800">
          <span className="block mb-1.5">Deskripsi gambar (alt text)</span>
          <input
            type="text"
            autoFocus
            className={inputClass}
            maxLength={180}
            value={alt}
            placeholder="Contoh: Hasil sablon DTF pada kaos hitam"
            onChange={(e) => setAlt(e.target.value)}
          />
        </label>

        <label className="block text-sm font-semibold text-gray-800">
          <span className="block mb-1.5">Keterangan di bawah gambar (opsional)</span>
          <input
            type="text"
            className={inputClass}
            maxLength={200}
            value={title}
            placeholder="Ditampilkan sebagai caption di bawah gambar"
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
          <div>
            {mode === 'edit' && onDelete && (
              <button
                type="button"
                onClick={onDelete}
                className={`${btnClass} border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 px-3`}
              >
                <Trash2 className="w-4 h-4" />
                <span>Hapus</span>
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className={`${btnClass} border border-gray-300 bg-white hover:bg-gray-50 text-gray-700`}
            >
              Batal
            </button>
            <button
              type="submit"
              className={`${btnClass} bg-blue-900 hover:bg-blue-800 text-white`}
            >
              {mode === 'insert' ? 'Sisipkan Gambar' : 'Simpan'}
            </button>
          </div>
        </div>
      </form>
    </ModalFrame>
  );
}
