import { db } from "../../db";
import { eq, sql, ilike, or, desc } from "drizzle-orm";
import { users } from "../../db/schema";

export const userRepo = {
  // 1. Get List with Pagination and Search
  async getList(page = 1, limit = 10, search?: string) {
    const offset = (page - 1) * limit;

    // Filter logic: Search by name or email
    const filter = search
      ? or(ilike(users.name, `%${search}%`), ilike(users.email, `%${search}%`))
      : undefined;

    const [data, totalCount] = await Promise.all([
      db.query.users.findMany({
        where: filter,
        limit,
        offset,
        orderBy: [desc(users.createdAt)],
        with: { addresses: true }, // Leveraging the relations we built
      }),
      db
        .select({ count: sql<number>`count(*)` })
        .from(users)
        .where(filter),
    ]);

    return {
      data,
      metadata: {
        total: Number(totalCount[0]?.count),
        page,
        limit,
        totalPages: Math.ceil(Number(totalCount[0]?.count) / limit),
      },
    };
  },

  // 2. Get by ID
  async getById(id: number) {
    return await db.query.users.findFirst({
      where: eq(users.id, id),
      with: { addresses: true },
    });
  },

  // 3. Get by Email
  async getByEmail(email: string) {
    return await db.query.users.findFirst({
      where: eq(users.email, email.toLowerCase()),
    });
  },

  // 4. Create User
  async create(values: typeof users.$inferInsert) {
    const [newUser] = await db.insert(users).values(values).returning();
    return newUser;
  },

  // 5. Update User
  async update(id: number, values: Partial<typeof users.$inferInsert>) {
    const [updatedUser] = await db
      .update(users)
      .set({ ...values, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return updatedUser;
  },

  // 6. Delete User (Hard Delete)
  async delete(id: number) {
    const [deletedUser] = await db
      .delete(users)
      .where(eq(users.id, id))
      .returning();
    return deletedUser;
  },
};
