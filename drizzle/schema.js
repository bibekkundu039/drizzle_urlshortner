import { mysqlTable, serial, varchar } from "drizzle-orm/mysql-core";

export const shortLinks = mysqlTable("short_links", {
  id: serial().primaryKey(),
  short_code: varchar({ length: 255 }).notNull().unique(),
  url: varchar({ length: 255 }).notNull(),
});
