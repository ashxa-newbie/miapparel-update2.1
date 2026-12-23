import { adminAuth, isRole } from '../_lib/firebaseAdmin.js';
import { withApiGuard } from '../_lib/handlers.js';
import { sendError, sendOk } from '../_lib/response.js';

/** Memeriksa ID token di server dan mengembalikan peran admin. */
export default withApiGuard({ rateLimitPrefix: 'admin-me', rateLimitMax: 30 }, async (req, res) => {
  const header = req.headers.authorization ?? '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!token) {
    sendError(res, 401, 'UNAUTHORIZED', 'Silakan login terlebih dahulu.');
    return;
  }

  let user;
  try {
    user = await adminAuth.verifyIdToken(token);
  } catch {
    sendError(res, 401, 'UNAUTHORIZED', 'Sesi tidak valid. Silakan login ulang.');
    return;
  }

  if (!isRole(user.role)) {
    sendError(res, 403, 'FORBIDDEN', 'Akun ini belum punya peran admin.');
    return;
  }

  sendOk(res, { email: user.email ?? null, role: user.role }, { cacheControl: 'no-store' });
});
