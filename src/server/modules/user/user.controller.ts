import { t } from "elysia";
import type { NewUser } from "../../db/schema";
import { UserModel } from "./user.model";
import { UserRepository } from "./user.repository";
import type { App } from "../..";

const userRepository = new UserRepository();

export const userController = (app: App) =>
  app.group("/users", (app) =>
    app
      .get("/", async () => {
        try {
          const rows = await userRepository.findAll();
          return rows.map(UserModel.fromDb);
        } catch (err) {
          console.error("Error fetching users:", err);
          throw new Error("Database Error");
        }
      })
      .post(
        "/",
        async ({ body }) => {
          try {
            const created = await userRepository.create(body as NewUser);
            return UserModel.fromDb(created);
          } catch (err) {
            console.error("Error creating user:", err);
            throw new Error("Database Error");
          }
        },
        {
          body: t.Object({
            name: t.String(),
            email: t.String({ format: "email" }),
          }),
        },
      ),
  );
