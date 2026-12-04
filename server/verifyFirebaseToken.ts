import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import type { Request, Response, NextFunction } from 'express';

export interface VerifiedFirebaseUser {
  uid: string;
  email: string;
  emailVerified: boolean;
  isAdmin: boolean;
}

declare global {
  namespace Express {
    interface Request {
      fbUser?: VerifiedFirebaseUser;
    }
  }
}

export const ADMIN_EMAIL = 'truongthcsnghiatrung2026@gmail.com';

let cachedApiKey: string | null = null;
function getFirebaseApiKey(): string {
  if (cachedApiKey) return cachedApiKey;
  const cfgPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
  const raw = fs.readFileSync(cfgPath, 'utf8');
  const parsed = JSON.parse(raw) as { apiKey?: string };
  if (!parsed.apiKey) {
    throw new Error('Missing apiKey in firebase-applet-config.json');
  }
  cachedApiKey = parsed.apiKey;
  return cachedApiKey;
}

interface CacheEntry {
  user: VerifiedFirebaseUser;
  expiresAt: number;
}
const tokenCache = new Map<string, CacheEntry>();

export async function verifyFirebaseIdToken(idToken: string): Promise<VerifiedFirebaseUser | null> {
  const hash = crypto.createHash('sha256').update(idToken).digest('hex');
  const cached = tokenCache.get(hash);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.user;
  }

  try {
    const apiKey = getFirebaseApiKey();
    const res = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      users?: Array<{ localId?: string; email?: string; emailVerified?: boolean }>;
    };
    const u = data.users?.[0];
    if (!u || !u.localId || !u.email) return null;

    const email = u.email.toLowerCase();
    const emailVerified = Boolean(u.emailVerified);
    const verified: VerifiedFirebaseUser = {
      uid: u.localId,
      email,
      emailVerified,
      isAdmin: emailVerified && email === ADMIN_EMAIL,
    };

    tokenCache.set(hash, { user: verified, expiresAt: Date.now() + 60_000 });
    if (tokenCache.size > 500) {
      const now = Date.now();
      for (const [k, v] of tokenCache.entries()) {
        if (v.expiresAt <= now) tokenCache.delete(k);
      }
    }
    return verified;
  } catch {
    return null;
  }
}

export async function requireFirebaseAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Vui lòng đăng nhập tài khoản để thực hiện thao tác này.' });
    return;
  }
  const token = authHeader.slice(7).trim();
  const verified = await verifyFirebaseIdToken(token);
  if (!verified || !verified.emailVerified) {
    res.status(401).json({ error: 'Phiên đăng nhập không hợp lệ hoặc email chưa được xác thực.' });
    return;
  }
  req.fbUser = verified;
  next();
}

export async function requireFirebaseAdmin(req: Request, res: Response, next: NextFunction) {
  await requireFirebaseAuth(req, res, () => {
    if (!req.fbUser?.isAdmin) {
      res.status(403).json({ error: 'Chỉ tài khoản quản trị viên mới có quyền thực hiện thao tác này.' });
      return;
    }
    next();
  });
}
