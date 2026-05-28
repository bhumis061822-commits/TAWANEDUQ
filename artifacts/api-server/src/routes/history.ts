import { Router, type IRouter } from "express";
import { db, historyTable } from "@workspace/db";
import { desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/history", async (req, res): Promise<void> => {
  const records = await db.select().from(historyTable).orderBy(desc(historyTable.createdAt));
  res.json(records.map(r => ({
    id: r.id,
    parentName: r.parentName,
    studentName: r.studentName,
    grade: r.grade,
    professions: r.professions as string[],
    schoolsGenerated: r.schoolsGenerated,
    email: r.parentEmail,
    createdAt: r.createdAt.toISOString(),
  })));
});

router.get("/history/stats", async (req, res): Promise<void> => {
  const records = await db.select().from(historyTable);
  const totalTests = records.length;
  const totalSchoolsGenerated = records.reduce((sum, r) => sum + r.schoolsGenerated, 0);

  const professionCounts: Record<string, number> = {};
  for (const r of records) {
    const profs = r.professions as string[];
    for (const p of profs) {
      professionCounts[p] = (professionCounts[p] ?? 0) + 1;
    }
  }

  const professionBreakdown = Object.entries(professionCounts)
    .map(([profession, count]) => ({ profession, count }))
    .sort((a, b) => b.count - a.count);

  res.json({ totalTests, totalSchoolsGenerated, professionBreakdown });
});

export default router;
