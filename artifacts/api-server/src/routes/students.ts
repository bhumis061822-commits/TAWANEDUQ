import { Router, type IRouter } from "express";
import { db, studentsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import jwt from "jsonwebtoken";
import { CreateStudentBody, GetStudentParams } from "@workspace/api-zod";

const router: IRouter = Router();
const JWT_SECRET = process.env.SESSION_SECRET ?? "tawaneduq-secret";

function getParentId(req: any): number | null {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) return null;
  try {
    const decoded = jwt.verify(authHeader.slice(7), JWT_SECRET) as { userId: number };
    return decoded.userId;
  } catch {
    return null;
  }
}

router.get("/students", async (req, res): Promise<void> => {
  const parentId = getParentId(req);
  if (!parentId) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const students = await db.select().from(studentsTable).where(eq(studentsTable.parentId, parentId));
  res.json(students.map(s => ({
    id: s.id,
    name: s.name,
    grade: s.grade,
    age: s.age ?? null,
    parentId: s.parentId,
    createdAt: s.createdAt.toISOString(),
  })));
});

router.post("/students", async (req, res): Promise<void> => {
  const parentId = getParentId(req);
  if (!parentId) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const parsed = CreateStudentBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [student] = await db.insert(studentsTable).values({ ...parsed.data, parentId }).returning();
  res.status(201).json({
    id: student.id,
    name: student.name,
    grade: student.grade,
    age: student.age ?? null,
    parentId: student.parentId,
    createdAt: student.createdAt.toISOString(),
  });
});

router.get("/students/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetStudentParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [student] = await db.select().from(studentsTable).where(eq(studentsTable.id, params.data.id));
  if (!student) {
    res.status(404).json({ error: "Student not found" });
    return;
  }
  res.json({
    id: student.id,
    name: student.name,
    grade: student.grade,
    age: student.age ?? null,
    parentId: student.parentId,
    createdAt: student.createdAt.toISOString(),
  });
});

export default router;
