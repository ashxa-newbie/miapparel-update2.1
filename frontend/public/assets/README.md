# Dokumentasi Asset MI Apparel

Folder ini menyimpan seluruh asset gambar statis yang disajikan oleh Vite di path `/assets/...`.

## 1. Struktur & Fungsi Folder Asset

```text
frontend/public/
├── logo.png                      # Logo utama MI Apparel
└── assets/
    ├── aistudio/                 # Asset internal / placeholder workspace lama
    ├── katalog/                  # Foto katalog produk & galeri detail produk
    ├── payment/                  # Logo resmi metode pembayaran & ikon pembayaran tunai (Footer)
    ├── portfolio/                # Logo klien & instansi pada bagian Portofolio
    ├── shipping/                 # Logo resmi jasa pengiriman & ikon kurir/pickup (Footer)
    ├── poster-*.png              # Banner/poster promosi hero carousel (lokasi dipertahankan)
    └── README.md                 # Dokumentasi pengelolaan asset ini
```

> **Catatan:** Jangan memindahkan atau menghapus file di `katalog/` maupun `poster-*.png` karena path-nya masih direferensikan oleh komponen katalog dan hero banner.

## 2. Lokasi Logo Pembayaran

Disimpan di `frontend/public/assets/payment/`:

| File | Keterangan | Sumber / Jenis |
| --- | --- | --- |
| `bca.svg` | Logo resmi BCA | Wikimedia Commons (SVG vektor) |
| `mandiri.svg` | Logo resmi Bank Mandiri | Wikimedia Commons (SVG vektor) |
| `bri.svg` | Logo resmi Bank Rakyat Indonesia (BRI) | Wikimedia Commons (SVG vektor) |
| `qris.svg` | Logo resmi QRIS | Wikimedia Commons (SVG vektor) |
| `cash-workshop.svg` | Ikon pembayaran tunai di workshop | Ikon SVG internal |

## 3. Lokasi Logo Jasa Pengiriman

Disimpan di `frontend/public/assets/shipping/`:

| File | Keterangan | Sumber / Jenis |
| --- | --- | --- |
| `jnt-cargo.svg` | Logo resmi J&T Cargo | `idn-finlogos` (SVG vektor) |
| `jne.svg` | Logo resmi JNE Express | `idn-finlogos` (SVG vektor) |
| `sicepat.svg` | Logo resmi SiCepat Ekspres | `idn-finlogos` (SVG vektor) |
| `instant-courier.svg` | Ikon layanan kurir instan | Ikon SVG internal |
| `pickup-workshop.svg` | Ikon ambil pesanan di workshop | Ikon SVG internal |

Seluruh logo pembayaran dan pengiriman dikonfigurasi secara terpusat di:

`frontend/src/data/footerAssets.ts`

Komponen `frontend/src/components/Footer.tsx` hanya membaca konfigurasi dari file tersebut sehingga tidak ada duplikasi path gambar di banyak komponen.

## 4. Cara Mengganti Logo yang Sudah Ada

Cukup timpa file dengan **nama file yang sama** agar tidak perlu mengubah kode sama sekali:

- Mengganti logo BCA: timpa `frontend/public/assets/payment/bca.svg`
- Mengganti logo JNE: timpa `frontend/public/assets/shipping/jne.svg`
- Mengganti ikon Cash Workshop: timpa `frontend/public/assets/payment/cash-workshop.svg`

Jika ekstensi file berubah (misalnya dari `.svg` ke `.png`), perbarui field `image` yang sesuai di `frontend/src/data/footerAssets.ts`.

## 5. Cara Menambahkan Logo Baru

1. Simpan file logo di folder yang sesuai:
   - Metode pembayaran → `frontend/public/assets/payment/<nama-brand>.svg`
   - Jasa pengiriman → `frontend/public/assets/shipping/<nama-ekspedisi>.svg`
2. Daftarkan entry baru di `frontend/src/data/footerAssets.ts`:

```typescript
// Contoh menambah metode pembayaran baru
{
  name: 'BNI',
  image: '/assets/payment/bni.svg',
  alt: 'Logo Bank BNI',
}

// Contoh menambah jasa pengiriman baru
{
  name: 'POS Indonesia',
  image: '/assets/shipping/pos-indonesia.svg',
  alt: 'Logo POS Indonesia',
}
```

3. Footer akan otomatis menampilkan logo baru tanpa perlu mengubah `Footer.tsx`.

## 6. Format File yang Disarankan

- **Utama:** `.svg` (vektor, tajam di layar Retina/HiDPI, ukuran file kecil, latar transparan).
- **Alternatif:** `.png` berlatar transparan dengan lebar minimal `300px` dan margin kosong seminimal mungkin (*tight crop*).
- Hindari gambar dengan background solid selain transparan, karena logo ditampilkan di dalam container putih (`bg-white`) pada footer bertema dark navy (`#111827`).
- Jangan menggunakan logo hasil rekayasa/teks biasa untuk menggantikan identitas resmi bank maupun ekspedisi.

## 7. Standar Penamaan File

- Gunakan huruf kecil (*lowercase*).
- Gunakan tanda hubung (`-`) sebagai pemisah kata (*kebab-case*), tanpa spasi atau simbol khusus.
- Gunakan nama singkat yang jelas dan konsisten:
  - Benar: `bca.svg`, `jnt-cargo.svg`, `cash-workshop.svg`, `pickup-workshop.svg`
  - Hindari: `Logo BCA FINAL (2).png`, `J&T Cargo.svg`
