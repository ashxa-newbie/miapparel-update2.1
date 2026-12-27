import { getDownloadURL, getStorage, ref, uploadBytes } from 'firebase/storage';
import { app } from './articles';
import { compressImage } from './image';

const storage = getStorage(app);
storage.maxUploadRetryTime = 15_000; // bawaan SDK 10 menit, terlalu lama untuk menunggu

export const STORAGE_WARNING =
  'Firebase Storage belum bisa dipakai, jadi gambar disimpan di dalam artikel. Cek aktivasi Storage dan Rules-nya.';

/**
 * Unggah gambar ke Storage. Kalau gagal (Storage belum aktif atau aturan menolak),
 * pakai gambar kecil yang disimpan di dalam artikel supaya admin tetap bisa bekerja.
 */
export async function storeImage(file: File, folder: string, maxWidth: number, fallbackChars: number) {
  const full = await compressImage(file, maxWidth, 2_000_000);
  try {
    const blob = await (await fetch(full)).blob();
    const target = ref(storage, `${folder}/${Date.now()}-${crypto.randomUUID()}.jpg`);
    await uploadBytes(target, blob, { contentType: 'image/jpeg', cacheControl: 'public,max-age=31536000,immutable' });
    return { url: await getDownloadURL(target), stored: true };
  } catch (err) {
    console.error(err);
    return { url: await compressImage(file, Math.min(maxWidth, 1200), fallbackChars), stored: false };
  }
}
