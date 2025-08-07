import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// 公司表
export const companies = pgTable("companies", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  description: text("description"),
});

// 部门表
export const departments = pgTable("departments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  companyId: varchar("company_id").notNull().references(() => companies.id, { onDelete: "cascade" }),
  description: text("description"),
});

// IDC机房表
export const idcs = pgTable("idcs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  location: text("location").notNull(),
  address: text("address"),
});

// 机架表
export const racks = pgTable("racks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  idcId: varchar("idc_id").notNull().references(() => idcs.id, { onDelete: "cascade" }),
  capacity: integer("capacity").default(42), // 默认42U
  description: text("description"),
});

// 服务器表
export const servers = pgTable("servers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  ip: text("ip").notNull(),
  companyId: varchar("company_id").notNull().references(() => companies.id, { onDelete: "cascade" }),
  departmentId: varchar("department_id").notNull().references(() => departments.id, { onDelete: "cascade" }),
  idcId: varchar("idc_id").notNull().references(() => idcs.id, { onDelete: "cascade" }),
  rackId: varchar("rack_id").notNull().references(() => racks.id, { onDelete: "cascade" }),
  cpu: text("cpu"),
  memory: text("memory"),
  storage: text("storage"),
  status: text("status").notNull().default("running"), // running, maintenance, offline
  notes: text("notes"),
});

// Insert schemas
export const insertCompanySchema = createInsertSchema(companies).omit({ id: true });
export const insertDepartmentSchema = createInsertSchema(departments).omit({ id: true });
export const insertIdcSchema = createInsertSchema(idcs).omit({ id: true });
export const insertRackSchema = createInsertSchema(racks).omit({ id: true });
export const insertServerSchema = createInsertSchema(servers).omit({ id: true });

// Types
export type Company = typeof companies.$inferSelect;
export type Department = typeof departments.$inferSelect;
export type Idc = typeof idcs.$inferSelect;
export type Rack = typeof racks.$inferSelect;
export type Server = typeof servers.$inferSelect;

export type InsertCompany = z.infer<typeof insertCompanySchema>;
export type InsertDepartment = z.infer<typeof insertDepartmentSchema>;
export type InsertIdc = z.infer<typeof insertIdcSchema>;
export type InsertRack = z.infer<typeof insertRackSchema>;
export type InsertServer = z.infer<typeof insertServerSchema>;
