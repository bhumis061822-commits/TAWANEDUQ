import { Router, type IRouter } from "express";
import { db, studentsTable, testsTable, schoolsTable, reviewsTable, historyTable } from "@workspace/db";
import { gte } from "drizzle-orm";

const router: IRouter = Router();

router.get("/dashboard/summary", async (req, res): Promise<void> => {
  const [students, tests, schools, reviews, history] = await Promise.all([
    db.select().from(studentsTable),
    db.select().from(testsTable),
    db.select().from(schoolsTable),
    db.select().from(reviewsTable),
    db.select().from(historyTable),
  ]);

  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const recentMatches = history.filter(h => h.createdAt >= thirtyDaysAgo).length;

  res.json({
    totalStudents: students.length,
    totalTests: tests.length,
    totalSchools: schools.length,
    totalReviews: reviews.length,
    recentMatches,
  });
});

export default router;
