import { relations } from "drizzle-orm";
import {
  pgTable,
  serial,
  text,
  varchar,
  integer,
  decimal,
  timestamp,
  boolean,
} from "drizzle-orm/pg-core";

const timestamps = {
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
};

// export const users = pgTable("users", {
//   id: serial("id").primaryKey(),
//   name: text("name").notNull(),
//   email: text("email").notNull().unique(),
//   createdAt: timestamp("created_at").defaultNow().notNull(),
// });

// --- USERS ---
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  phone: text("phone").notNull(),
  role: text("role").default("employee"),
  ...timestamps,
});

// --- COUNTRIES ---
export const countries = pgTable("countries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  code: varchar("code", { length: 3 }),
  ...timestamps,
});

// --- PROVIDERS ---
export const providers = pgTable("providers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(), // e.g., 'UPS'
  ...timestamps,
});

// --- DELIVERY TYPES ---
export const deliveryTypes = pgTable("delivery_types", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  basePrice: decimal("base_price", { precision: 10, scale: 2 }),
  ...timestamps,
});

// --- PRICING MATRIX (The "Live" Rates) ---
export const pricingMatrices = pgTable("pricing_matrices", {
  id: serial("id").primaryKey(),
  providerId: integer("provider_id").references(() => providers.id),
  originCityId: integer("origin_city_id").references(() => countries.id),
  destinationCityId: integer("destination_city_id").references(
    () => countries.id,
  ),
  minWeight: decimal("min_weight"),
  maxWeight: decimal("max_weight"),
  price: decimal("price").notNull(),
  deliveryTypeId: integer("delivery_type_id").references(
    () => deliveryTypes.id,
  ),
  ...timestamps,
});

// --- ORDERS (The Immutable Record) ---
export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  trackingNumber: varchar("tracking_number", { length: 100 }),
  clientId: integer("client_id").references(() => users.id),
  createdById: integer("created_by_id").references(() => users.id),

  // Physical Data
  actualWeight: decimal("actual_weight").notNull(),
  length: decimal("length").notNull(),
  width: decimal("width").notNull(),
  height: decimal("height").notNull(),

  // Snapshot Data (Price at time of creation)
  billableWeight: decimal("billable_weight").notNull(),
  snapshotPrice: decimal("snapshot_price").notNull(),

  // Foreign Keys
  originCityId: integer("origin_city_id").references(() => countries.id),
  destinationCityId: integer("destination_city_id").references(
    () => countries.id,
  ),
  providerId: integer("provider_id").references(() => providers.id),
  deliveryTypeId: integer("delivery_type_id").references(
    () => deliveryTypes.id,
  ),

  ...timestamps,
});

// --- ADDRESSES ---
export const addresses = pgTable("addresses", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .references(() => users.id)
    .notNull(),
  cityId: integer("city_id")
    .references(() => countries.id)
    .notNull(),

  label: varchar("label", { length: 100 }).notNull(), // e.g., "Main Warehouse", "Home", "Office"
  streetAddress: text("street_address").notNull(),
  zipCode: varchar("zip_code", { length: 10 }),
  latitude: decimal("latitude"),
  longitude: decimal("longitude"),
  buildingNumber: varchar("building_number", { length: 50 }),
  isDefault: boolean("is_default").default(false).notNull(),

  // Audit columns
  ...timestamps,
});

// --- USER RELATIONS ---
export const userRelations = relations(users, ({ many }) => ({
  orders: many(orders),
  addresses: many(addresses),
}));

// --- ADDRESS RELATIONS ---
export const addressRelations = relations(addresses, ({ one }) => ({
  user: one(users, { fields: [addresses.userId], references: [users.id] }),
  city: one(countries, {
    fields: [addresses.cityId],
    references: [countries.id],
  }),
}));

// --- CITY RELATIONS ---
export const cityRelations = relations(countries, ({ many }) => ({
  originOrders: many(orders, { relationName: "originCity" }),
  destinationOrders: many(orders, { relationName: "destinationCity" }),
  addresses: many(addresses),
  pricingAsOrigin: many(pricingMatrices, { relationName: "pricingOrigin" }),
  pricingAsDest: many(pricingMatrices, { relationName: "pricingDest" }),
}));

// --- ORDER RELATIONS ---
export const orderRelations = relations(orders, ({ one }) => ({
  client: one(users, { fields: [orders.clientId], references: [users.id] }),
  provider: one(providers, {
    fields: [orders.providerId],
    references: [providers.id],
  }),
  creator: one(users, { fields: [orders.createdById], references: [users.id] }),
  originCity: one(countries, {
    fields: [orders.originCityId],
    references: [countries.id],
    relationName: "originCity",
  }),
  destinationCity: one(countries, {
    fields: [orders.destinationCityId],
    references: [countries.id],
    relationName: "destinationCity",
  }),
}));

// --- PRICING MATRIX RELATIONS ---
export const pricingMatrixRelations = relations(pricingMatrices, ({ one }) => ({
  provider: one(providers, {
    fields: [pricingMatrices.providerId],
    references: [providers.id],
  }),
  originCity: one(countries, {
    fields: [pricingMatrices.originCityId],
    references: [countries.id],
    relationName: "pricingOrigin",
  }),
  destinationCity: one(countries, {
    fields: [pricingMatrices.destinationCityId],
    references: [countries.id],
    relationName: "pricingDest",
  }),
  deliveryType: one(deliveryTypes, {
    fields: [pricingMatrices.deliveryTypeId],
    references: [deliveryTypes.id],
  }),
}));

// --- PROVIDER RELATIONS ---
export const providerRelations = relations(providers, ({ many }) => ({
  orders: many(orders),
  rates: many(pricingMatrices),
}));

export type Address = typeof addresses.$inferSelect;
export type NewAddress = typeof addresses.$inferInsert;

export type Country = typeof countries.$inferSelect;
export type NewCountry = typeof countries.$inferInsert;

export type Provider = typeof providers.$inferSelect;
export type NewProvider = typeof providers.$inferInsert;

export type PricingMatrix = typeof pricingMatrices.$inferSelect;
export type NewPricingMatrix = typeof pricingMatrices.$inferInsert;

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;

export type Order = typeof orders.$inferSelect;
export type NewOrder = typeof orders.$inferInsert;
