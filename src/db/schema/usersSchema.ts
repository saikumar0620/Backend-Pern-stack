import { boolean, pgTable, serial, text, timestamp, uniqueIndex, varchar } from "drizzle-orm/pg-core";


const users = pgTable("users", {
  id:serial("id").primaryKey(),
  name: varchar("name", { length: 20 }).notNull(),
  email: varchar("email", { length: 30 }).notNull().unique(),
  password: varchar("password", { length: 16 }).notNull(),
  bio: text("bio"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
},
  (table)=> [
    uniqueIndex("email_unique").on(table.email )
  
])