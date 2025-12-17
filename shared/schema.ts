import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table (kept from original)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Chat messages table
export const messages = pgTable("messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  content: text("content").notNull(),
  role: text("role").notNull(), // 'user' | 'assistant'
  language: text("language").notNull().default("en"), // 'en' | 'ta'
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertMessageSchema = createInsertSchema(messages).omit({
  id: true,
  createdAt: true,
});

export type InsertMessage = z.infer<typeof insertMessageSchema>;
export type Message = typeof messages.$inferSelect;

// Sales data table (from Excel)
export const sales = pgTable("sales", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  itemName: text("item_name").notNull(),
  category: text("category").notNull(),
  quantity: varchar("quantity").notNull(),
  price: varchar("price").notNull(),
  revenue: varchar("revenue").notNull(),
  date: timestamp("date").notNull(),
  week: varchar("week").notNull(),
  dayOfWeek: text("day_of_week").notNull(),
});

export const insertSalesSchema = createInsertSchema(sales).omit({ id: true });
export type InsertSales = z.infer<typeof insertSalesSchema>;
export type Sales = typeof sales.$inferSelect;

// Attendance records
export const attendance = pgTable("attendance", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  employeeId: text("employee_id").notNull(),
  employeeName: text("employee_name").notNull(),
  date: timestamp("date").notNull(),
  status: text("status").notNull(), // present, absent, leave
  hoursWorked: varchar("hours_worked"),
});

export const insertAttendanceSchema = createInsertSchema(attendance).omit({ id: true });
export type InsertAttendance = z.infer<typeof insertAttendanceSchema>;
export type Attendance = typeof attendance.$inferSelect;

// Procurement/orders data
export const procurement = pgTable("procurement", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  itemName: text("item_name").notNull(),
  supplier: text("supplier").notNull(),
  quantity: varchar("quantity").notNull(),
  costPerUnit: varchar("cost_per_unit").notNull(),
  totalCost: varchar("total_cost").notNull(),
  orderDate: timestamp("order_date").notNull(),
  deliveryDate: timestamp("delivery_date"),
});

export const insertProcurementSchema = createInsertSchema(procurement).omit({ id: true });
export type InsertProcurement = z.infer<typeof insertProcurementSchema>;
export type Procurement = typeof procurement.$inferSelect;

// Audit logs for query tracking
export const auditLogs = pgTable("audit_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userQuery: text("user_query").notNull(),
  language: text("language").notNull(),
  generatedSQL: text("generated_sql").notNull(),
  results: text("results"), // JSON stringified
  response: text("response").notNull(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

export const insertAuditLogSchema = createInsertSchema(auditLogs).omit({ id: true, timestamp: true });
export type InsertAuditLog = z.infer<typeof insertAuditLogSchema>;
export type AuditLog = typeof auditLogs.$inferSelect;

// Frontend-only types for chat interface
export type ChatMessage = {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  language: 'en' | 'ta';
  timestamp: Date;
  sqlQuery?: string;
  results?: any;
};

export type TranscriptionResult = {
  text: string;
  language: 'en' | 'ta';
};
