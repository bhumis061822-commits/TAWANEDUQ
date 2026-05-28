import { Router, type IRouter } from "express";
import { db, testsTable, testResultsTable, historyTable, studentsTable, usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import jwt from "jsonwebtoken";
import { GenerateTestQueryParams, SubmitTestBody, GetTestResultParams } from "@workspace/api-zod";
import { getQuestionsForGrade, calculateProfessions } from "../lib/questions";

const router: IRouter = Router();
const JWT_SECRET = process.env.SESSION_SECRET ?? "tawaneduq-secret";

function getUserId(req: any): number | null {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) return null;
  try {
    const decoded = jwt.verify(authHeader.slice(7), JWT_SECRET) as { userId: number };
    return decoded.userId;
  } catch {
    return null;
  }
}

router.get("/tests/generate", async (req, res): Promise<void> => {
  const parsed = GenerateTestQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const { grade, studentId } = parsed.data;
  const questions = getQuestionsForGrade(grade).map(q => ({
    id: q.id,
    text: q.text,
    options: q.options,
  }));

  const [test] = await db.insert(testsTable).values({
    grade,
    studentId: studentId ?? null,
    questions,
  }).returning();

  res.json({
    id: test.id,
    grade: test.grade,
    studentId: test.studentId ?? null,
    questions,
    createdAt: test.createdAt.toISOString(),
  });
});

router.post("/tests/submit", async (req, res): Promise<void> => {
  const parsed = SubmitTestBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const { testId, answers, studentId } = parsed.data;

  const [test] = await db.select().from(testsTable).where(eq(testsTable.id, testId));
  if (!test) {
    res.status(404).json({ error: "Test not found" });
    return;
  }

  const fullQuestions = getQuestionsForGrade(test.grade);
  const professions = calculateProfessions(fullQuestions, answers);
  const totalScore = professions[0]?.score ?? 0;

  const [result] = await db.insert(testResultsTable).values({
    testId,
    studentId: studentId ?? null,
    totalScore: totalScore.toString(),
    professions,
  }).returning();

  const userId = getUserId(req);
  let studentName = "Student";
  let parentName = "Parent";
  let parentEmail = "parent@example.com";

  if (studentId) {
    const [student] = await db.select().from(studentsTable).where(eq(studentsTable.id, studentId));
    if (student) {
      studentName = student.name;
      if (userId) {
        const [user] = await db.select().from(usersTable).where(eq(usersTable.id, userId));
        if (user) {
          parentName = user.name;
          parentEmail = user.email;
        }
      }
    }
  } else if (userId) {
    const [user] = await db.select().from(usersTable).where(eq(usersTable.id, userId));
    if (user) {
      parentName = user.name;
      parentEmail = user.email;
    }
  }

  await db.insert(historyTable).values({
    parentName,
    parentEmail,
    studentName,
    grade: test.grade,
    professions: professions.map(p => p.name),
    schoolsGenerated: 0,
    testResultId: result.id,
  });

  res.json({
    id: result.id,
    testId: result.testId,
    studentId: result.studentId ?? null,
    totalScore,
    professions,
    createdAt: result.createdAt.toISOString(),
  });
});

router.get("/tests/:id/result", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetTestResultParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [result] = await db.select().from(testResultsTable).where(eq(testResultsTable.id, params.data.id));
  if (!result) {
    res.status(404).json({ error: "Test result not found" });
    return;
  }
  res.json({
    id: result.id,
    testId: result.testId,
    studentId: result.studentId ?? null,
    totalScore: parseFloat(result.totalScore),
    professions: result.professions as { name: string; score: number; description: string }[],
    createdAt: result.createdAt.toISOString(),
  });
});

export default router;
