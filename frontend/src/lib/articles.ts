import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import {
  getFirestore, collection, doc, getDoc, getDocs, setDoc, deleteDoc, query, where,
} from 'firebase/firestore/lite';

// Proyek Firebase khusus artikel. Konfigurasi web ini memang publik;
// keamanan data diatur oleh firestore.rules.
const firebaseConfig = {
  apiKey: 'AIzaSyAvVWSWnWvsUGPAN8MGlCZz6F3Mhxne1Lc',
  authDomain: 'gen-lang-client-06582729-268bb.firebaseapp.com',
  projectId: 'gen-lang-client-06582729-268bb',
  storageBucket: 'gen-lang-client-06582729-268bb.firebasestorage.app',
  appId: '1:582904053985:web:fb695383e542f072e037a0',
};

// Diberi nama supaya tidak bentrok dengan Firebase milik fitur upload Drive.
export const app = getApps().find((a) => a.name === 'artikel') ?? initializeApp(firebaseConfig, 'artikel');
export const auth = getAuth(app);
const db = getFirestore(app);
const artikel = collection(db, 'artikel');

export type Article = {
  slug: string;
  judul: string;
  ringkasan: string;
  isi: string;
  sampul: string;
  terbit: boolean;
  tanggal: number;
  /** Dokumen Tiptap sebagai teks JSON. Artikel lama hanya punya `isi`. */
  konten?: string;
  kategori?: string;
  tag?: string[];
  penulis?: string;
  arsip?: boolean;
  seoJudul?: string;
  seoDeskripsi?: string;
  kataKunci?: string;
  canonical?: string;
  altSampul?: string;
  diubah?: number;
};

export type Status = 'draf' | 'terbit' | 'arsip';
export const statusOf = (a: Article): Status => (a.arsip ? 'arsip' : a.terbit ? 'terbit' : 'draf');

const newestFirst = (a: Article, b: Article) => b.tanggal - a.tanggal;
const toArticle = (id: string, data: object) => ({ ...(data as Article), slug: id });

/** Semua artikel termasuk draf. Hanya berhasil untuk admin (diatur di firestore.rules). */
export async function listAll() {
  const snap = await getDocs(artikel);
  return snap.docs.map((d) => toArticle(d.id, d.data())).sort(newestFirst);
}

export async function listPublished() {
  const snap = await getDocs(query(artikel, where('terbit', '==', true)));
  return snap.docs.map((d) => toArticle(d.id, d.data())).sort(newestFirst);
}

export async function getArticle(slug: string) {
  const snap = await getDoc(doc(artikel, slug));
  return snap.exists() ? toArticle(snap.id, snap.data()) : null;
}

export const saveArticle = ({ slug, ...data }: Article) => setDoc(doc(artikel, slug), data);
export const removeArticle = (slug: string) => deleteDoc(doc(artikel, slug));

export const slugify = (text: string) =>
  text.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'artikel';

export const formatDate = (ms: number) =>
  new Intl.DateTimeFormat('id-ID', { dateStyle: 'long', timeZone: 'Asia/Jakarta' }).format(ms);
