# AGENTS.md — MI Apparel

Panduan wajib untuk seluruh AI agent dan kontributor yang bekerja pada repositori **MI Apparel** (`ashxa-newbie/miapparel-update2.1`, branch `main`).

## 1. Sinkronisasi & Deployment

- **Repositori resmi:** `https://github.com/ashxa-newbie/miapparel-update2.1.git`
- **Branch utama:** `main`
- **Sebelum mengubah kode:** jalankan `git status`. Jika ada perubahan lokal, commit dulu lalu jalankan `git pull --rebase origin main`. Jika terjadi konflik, **jangan menghapus salah satu versi** — tunjukkan konflik terlebih dahulu kepada pemilik proyek.
- **Deployment:** **Hanya melalui `git push origin main`** (auto-deploy Vercel).
- **DILARANG:**
  - `git push --force` atau `--force-with-lease`
  - `vercel --prod`
  - Menghapus fitur, aset, konfigurasi bisnis, atau data produk yang sudah ada tanpa persetujuan eksplisit.

## 2. Arsitektur Proyek

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS 4 (`frontend/`).
  - Entry point (`frontend/src/main.tsx`) memuat halaman secara lazy berdasarkan pathname:
    - `/artikel` dan `/artikel/:slug` → `frontend/src/pages/Articles.tsx`
    - `/admin` dan `/admin/*` → `frontend/src/pages/Admin.tsx`
    - Rute lainnya → `frontend/src/App.tsx` (landing page utama)
- **Backend / API (Vercel Serverless Functions):**
  - Endpoint modular di `api/` (shared library di `api/_lib/`), kompatibel dengan Node.js ESM (`"type": "module"` — gunakan ekstensi `.js` untuk relative import antar file TypeScript di `api/` dan `backend/`).
  - Server lokal (`backend/server.ts` + `backend/app.ts`) mendelegasikan seluruh rute `/api/*` ke handler yang sama dengan Vercel.
  - `vercel.json` mengatur `buildCommand: "npm run build:client"`, `outputDirectory: "dist"`, dan rewrite SPA yang mengecualikan `/api`.
- **Aset statis (`frontend/public/`):**
  - `logo.png`, `favicon.ico`, `icon.png`, `apple-icon.png`
  - `assets/katalog/`, `assets/poster-*.png`, `assets/aistudio/`
  - `assets/payment/` & `assets/shipping/` (dikelola terpusat lewat `frontend/src/data/footerAssets.ts` — lihat `frontend/public/assets/README.md`)

## 3. Fitur yang Wajib Dipertahankan (Jangan Dihapus)

### A. Halaman `/artikel` dan `/admin` (`frontend/src/pages/`)
- `frontend/src/pages/Layout.tsx` — Layout bersama halaman Artikel dan Admin (header + navigasi `Beranda` & `Artikel`).
- `frontend/src/pages/Articles.tsx` — Daftar artikel terbit (dengan filter kategori via `?kategori=`) dan halaman detail artikel (`/artikel/:slug`) termasuk SEO meta tag, canonical URL, dan daftar artikel terkait.
- `frontend/src/pages/Admin.tsx` — Dashboard admin berbasis Google Sign-In untuk membuat, mengedit, mencari, memfilter (`draf` / `terbit` / `arsip`, kategori), mempratinjau, mempaginasi, dan menghapus artikel, lengkap dengan pengaturan SEO (judul SEO, deskripsi SEO, kata kunci, canonical URL, alt text foto sampul) dan slug custom.
- Navigasi link `/artikel` di `frontend/src/components/Header.tsx` (desktop & mobile) harus tetap ada.

### B. Editor Tiptap (`frontend/src/components/article/`)
- `frontend/src/components/article/Editor.tsx` — Rich-text editor Tiptap v3 (`@tiptap/react`, `@tiptap/starter-kit`, `@tiptap/extension-text-align`, `@tiptap/extension-image`) dengan toolbar sticky (H1–H3, Paragraf, Tebal, Miring, Garis bawah, Daftar, Kutipan, Link, Gambar dengan alt text & caption, Perataan teks, Pemisah, Urungkan/Ulangi).
- `frontend/src/components/article/ArticleBody.tsx` — Renderer dokumen Tiptap berbasis elemen React murni (tanpa `innerHTML` / `dangerouslySetInnerHTML`), dengan sanitasi URL link (`safeLink`) dan gambar (`safeImage`), serta fallback `toDoc()` untuk artikel lama berformat teks polos.

### C. Firebase (`frontend/src/lib/`)
Terdapat **dua instance Firebase terpisah** agar tidak bentrok:
1. **Firebase Artikel** (named app `'artikel'`, project `gen-lang-client-06582729-268bb`):
   - `frontend/src/lib/articles.ts` — Auth Google, operasi CRUD Firestore (`firebase/firestore/lite`) koleksi `artikel`, helper `slugify`, `statusOf`, dan `formatDate`.
   - `frontend/src/lib/image.ts` — Kompresi foto di browser via Canvas (`compressImage`) agar aman terhadap batas ukuran dokumen Firestore (1 MB).
   - `frontend/src/lib/upload.ts` — Upload gambar ke Firebase Storage (`articles/featured`, `articles/content`, retry timeout 15 detik) dengan fallback kompresi base64 jika Storage belum aktif atau aturan menolak.
2. **Firebase Google Drive Upload** (default app dari `firebase-applet-config.json`, project `gen-lang-client-0658272913`):
   - `frontend/src/lib/googleDrive.ts` — Upload file desain pesanan ke Google Drive pada `ProductDetailView.tsx`.
3. **API Client:**
   - `frontend/src/lib/api.ts` — Client HTTP bertipe ketat untuk endpoint `/api/*` dengan `AbortSignal` dan penanganan error standar.

### D. Aturan Keamanan & Endpoint Admin
- `firestore.rules` — Mengatur akses baca/tulis koleksi `artikel` (publik hanya boleh membaca dokumen dengan `terbit == true`; admin terverifikasi boleh membaca/menulis semua dokumen).
- `storage.rules` — Mengatur akses baca/buat/hapus file di `articles/**` (publik boleh baca; admin boleh membuat file `image/*` < 5 MB dan menghapus).
- `api/_lib/firebaseAdmin.ts` — Inisialisasi Firebase Admin SDK (`projectId: 'gen-lang-client-06582729-268bb'`) untuk verifikasi ID token dan tipe `Role` (`'super_admin' | 'editor'`).
- `api/admin/me.ts` — Endpoint `GET /api/admin/me` (menggunakan `withApiGuard`, rate limit 30/menit) yang memverifikasi `Authorization: Bearer <token>` di server dan memeriksa Custom Claim `role` (`super_admin` atau `editor`). Juga terdaftar di `backend/app.ts` untuk server lokal.

## 4. Aturan Keamanan & Kualitas Kode

- Jangan menyimpan secret, private key, atau token sensitif pada variabel `VITE_*` atau kode frontend.
- Jangan menambahkan `dangerouslySetInnerHTML` / `innerHTML` pada renderer artikel.
- Jangan mengganti relative URL `/api/*` dengan hardcoded `localhost`.
- Jangan menimpa/menghapus `firestore.rules`, `storage.rules`, atau endpoint `api/admin/*`.
- Pastikan setiap perubahan penting lolos `npm run lint` (`tsc --noEmit`) dan `npm run build` sebelum di-push.
- Pastikan seluruh perubahan yang melibatkan `/artikel` atau `/admin` tetap kompatibel dengan `api/admin/me.ts` dan alur lazy-loading di `frontend/src/main.tsx`.

## 5. Catatan Konfigurasi Aktif

- `firestore.rules` dan `storage.rules` saat ini masih memakai placeholder email `'GANTI_DENGAN_EMAIL_ADMIN@gmail.com'`. Ganti dengan email admin resmi saat mengaktifkan rules di Firebase Console.
- Verifikasi Custom Claims (`super_admin` / `editor`) di `api/admin/me.ts` memerlukan token yang memiliki claim `role`. Konfigurasi service account baru dibutuhkan jika nantinya menambahkan endpoint untuk mengatur Custom Claims.
- Pada pengembangan lokal setelah pull yang menambah dependency baru (seperti `@tiptap/*` dan `firebase-admin`), jalankan `npm install` terlebih dahulu.
