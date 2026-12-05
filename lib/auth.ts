import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { db } from '@/lib/db';
const secret = new TextEncoder().encode(process.env.SESSION_SECRET || 'development-secret-change-this-before-deploying-32chars');
export async function createSession(userId: string) {
 const token = await new SignJWT({ sub: userId }).setProtectedHeader({ alg: 'HS256' }).setIssuedAt().setExpirationTime('7d').sign(secret);
 const jar = await cookies(); jar.set('shemflix_session', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 7 });
}
export async function currentUser() {
 const jar = await cookies(); const token = jar.get('shemflix_session')?.value; if (!token) return null;
 try { const { payload } = await jwtVerify(token, secret); if (!payload.sub) return null; return await db.user.findUnique({ where: { id: payload.sub }, select: { id:true, name:true, email:true, role:true } }); } catch { return null; }
}
export async function destroySession() { const jar = await cookies(); jar.delete('shemflix_session'); }
