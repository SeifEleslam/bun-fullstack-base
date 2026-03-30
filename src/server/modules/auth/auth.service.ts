import { db } from "../../db";
import { users, type User } from "../../db/schema";
import { eq } from "drizzle-orm";
import * as jose from "jose";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "dev-secret-change-me",
);

const JWT_EXPIRES_IN = 60 * 60 * 24 * 30;

export interface AuthTokenPayload {
  sub: string;
  email: string;
  role: string | null;
}

export async function hashPassword(password: string): Promise<string> {
  return Bun.password.hash(password);
}

export async function verifyPassword(
  password: string,
  hash: string,
): Promise<boolean> {
  return Bun.password.verify(password, hash);
}

export async function findUserByEmail(email: string): Promise<User | null> {
  const [user] = await db.select().from(users).where(eq(users.email, email));
  return user ?? null;
}

export async function createJwtToken(
  user: User,
): Promise<{ token: string; payload: AuthTokenPayload }> {
  const payload: AuthTokenPayload & jose.JWTPayload = {
    exp: Math.floor(Date.now() / 1000) + JWT_EXPIRES_IN,
    sub: String(user.id),
    email: user.email,
    role: user.role ?? null,
    iat: Math.floor(Date.now() / 1000),
  };

  const token = await new jose.SignJWT(payload)
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .sign(JWT_SECRET);

  return { token, payload };
}

export async function verifyJwtToken(
  token: string,
): Promise<AuthTokenPayload | null> {
  try {
    const { payload } = await jose.jwtVerify<AuthTokenPayload>(
      token,
      JWT_SECRET,
    );
    return payload;
  } catch {
    return null;
  }
}
