import { getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

// Verifikasi ID token hanya butuh Project ID (tidak rahasia).
// Kunci service account baru diperlukan untuk mengatur Custom Claims (Modul 2).
const PROJECT_ID = 'gen-lang-client-06582729-268bb';

const app = getApps()[0] ?? initializeApp({ projectId: PROJECT_ID });

export const adminAuth = getAuth(app);

export type Role = 'super_admin' | 'editor';

export const isRole = (value: unknown): value is Role =>
  value === 'super_admin' || value === 'editor';
