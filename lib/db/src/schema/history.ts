import { pgTable, text, serial, integer, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const historyTable = pgTable("history", {
  id: serial("id").primaryKey(),
  parentName: text("parent_name").notNull(),
  parentEmail: text("parent_email").notNull(),
  studentName: text("student_name").notNull(),
  grade: integer("grade").notNull(),
  professions: jsonb("professions").notNull(),
  schoolsGenerated: integer("schools_generated").notNull().default(0),
  testResultId: integer("test_result_id"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertHistorySchema = createInsertSchema(historyTable).omit({ id: true, createdAt: true });
export type InsertHistory = z.infer<typeof insertHistorySchema>;
export type History = typeof historyTable.$inferSelect;
