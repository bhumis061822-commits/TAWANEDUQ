import { Router, type IRouter } from "express";
import { db, reviewsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import jwt from "jsonwebtoken";
import { CreateReviewBody, DeleteReviewParams, ListReviewsQueryParams } from "@workspace/api-zod";

const router: IRouter = Router();
const JWT_SECRET = process.env.SESSION_SECRET ?? "tawaneduq-secret";

function getParentName(req: any): string {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) return "Anonymous";
  try {
    const decoded = jwt.verify(authHeader.slice(7), JWT_SECRET) as { name?: string };
    return decoded.name ?? "Parent";
  } catch {
    return "Anonymous";
  }
}

router.get("/reviews", async (req, res): Promise<void> => {
  const parsed = ListReviewsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  let reviews = await db.select().from(reviewsTable);
  if (parsed.data.schoolId) {
    reviews = reviews.filter(r => r.schoolId === parsed.data.schoolId);
  }
  res.json(reviews.map(r => ({
    id: r.id,
    schoolId: r.schoolId,
    parentName: r.parentName,
    rating: r.rating,
    comment: r.comment,
    createdAt: r.createdAt.toISOString(),
  })));
});

router.post("/reviews", async (req, res): Promise<void> => {
  const parsed = CreateReviewBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const parentName = getParentName(req);
  const [review] = await db.insert(reviewsTable).values({ ...parsed.data, parentName }).returning();
  res.status(201).json({
    id: review.id,
    schoolId: review.schoolId,
    parentName: review.parentName,
    rating: review.rating,
    comment: review.comment,
    createdAt: review.createdAt.toISOString(),
  });
});

router.delete("/reviews/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = DeleteReviewParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  await db.delete(reviewsTable).where(eq(reviewsTable.id, params.data.id));
  res.sendStatus(204);
});

export default router;
