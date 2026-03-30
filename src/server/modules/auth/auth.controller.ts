import { t } from "elysia";
import { db } from "../../db";
import { users } from "../../db/schema";
import {
  createJwtToken,
  findUserByEmail,
  hashPassword,
  verifyJwtToken,
  verifyPassword,
} from "./auth.service";
import { eq } from "drizzle-orm";
import type { App } from "../..";

const isProd = process.env.NODE_ENV === "production";
const COOKIE_NAME = "auth_token";

export const authController = (app: App) =>
  app.group("/auth", (app) =>
    app
      .post(
        "/auth/login",
        async ({ body, set, cookie }) => {
          const user = await findUserByEmail(body.email);
          if (!user) {
            set.status = 401;
            return { error: "Invalid credentials" };
          }

          const ok = await verifyPassword(body.password, user.password);
          if (!ok) {
            set.status = 401;
            return { error: "Invalid credentials" };
          }

          const { token, payload } = await createJwtToken(user);
          cookie[COOKIE_NAME]?.set({
            value: token,
            httpOnly: true,
            secure: isProd,
            sameSite: "lax",
            maxAge: 3600,
          });

          return {
            user: {
              id: user.id,
              name: user.name,
              email: user.email,
              role: user.role,
            },
            token,
            payload,
          };
        },
        {
          body: t.Object({
            email: t.String({ format: "email" }),
            password: t.String(),
          }),
        },
      )

      .post("/auth/logout", ({ cookie }) => {
        cookie[COOKIE_NAME]?.set({
          value: "",
          httpOnly: true,
          secure: isProd,
          sameSite: "lax",
          maxAge: 0,
        });
        return { success: true };
      })

      .get("/auth/me", async ({ set, cookie }) => {
        const token = cookie.auth_token?.value as string | undefined;
        if (!token) {
          set.status = 401;
          return { error: "Unauthenticated" };
        }
        const payload = await verifyJwtToken(token);

        if (!payload) {
          set.status = 401;
          return { error: "Invalid token" };
        }

        const userId = Number(payload.sub);
        const [user] = await db
          .select({
            id: users.id,
            name: users.name,
            email: users.email,
            role: users.role,
          })
          .from(users)
          .where(eq(users.id, userId));

        if (!user) {
          set.status = 404;
          return { error: "User not found" };
        }

        return { user, payload };
      }),
  );
