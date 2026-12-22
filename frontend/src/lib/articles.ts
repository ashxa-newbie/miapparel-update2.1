import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import {
  getFirestore, collection, doc, getDoc, getDocs, setDoc, deleteDoc, query, where,
} from 'firebase/firestore/lite';
import firebaseConfig from '../../../firebase-applet-config.json';

const app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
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
};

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
