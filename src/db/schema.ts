import {
  sqliteTable,
  text,
  integer,
  real,
} from "drizzle-orm/sqlite-core";

export const users = sqliteTable("users", {
  id: text("id").primaryKey(),

  email: text("email").notNull().unique(),

  role: text("role").notNull(),

  firstName: text("first_name"),

  lastName: text("last_name"),

  createdAt: integer("created_at"),
});

export const properties = sqliteTable("properties", {
  id: text("id").primaryKey(),

  landlordId: text("landlord_id").notNull(),

  nickname: text("nickname").notNull(),

  street: text("street").notNull(),

  city: text("city").notNull(),

  state: text("state").notNull(),

  zip: text("zip").notNull(),

  bedrooms: integer("bedrooms"),

  bathrooms: real("bathrooms"),
});

export const tenantAssignments = sqliteTable(
  "tenant_assignments",
  {
    id: text("id").primaryKey(),

    propertyId: text("property_id").notNull(),

    tenantId: text("tenant_id").notNull(),

    rentAmount: real("rent_amount").notNull(),

    status: text("status").notNull(),
  }
);