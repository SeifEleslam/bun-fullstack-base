import type { User } from "../../db/schema";
import { userRepo } from "./user.repository";

export class UserModel implements Partial<User> {
  id?: number;
  name?: string;
  email?: string;
  createdAt?: Date;
  password?: string;
  phone?: string;
  role?: string | null;
  updatedAt?: Date;

  constructor(id: number) {
    this.id = id;
  }

  async fetchDetails() {
    if (!this.id) return;
    const user = await userRepo.getById(this.id);
    if (!user) this.id = undefined;
    else Object.assign(this, user);
  }
}
