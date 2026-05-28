import { Router, type IRouter } from "express";
import { db, paymentsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import jwt from "jsonwebtoken";
import { CreatePaymentBody, GetPaymentParams } from "@workspace/api-zod";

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

router.post("/payments/checkout", async (req, res): Promise<void> => {
  const parsed = CreatePaymentBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const userId = getUserId(req);
  const [payment] = await db.insert(paymentsTable).values({
    amount: "99.00",
    currency: "INR",
    status: "completed",
    testResultId: parsed.data.testResultId,
    userId: userId ?? null,
  }).returning();

  res.json({
    id: payment.id,
    amount: parseFloat(payment.amount),
    currency: payment.currency,
    status: payment.status,
    testResultId: payment.testResultId,
    createdAt: payment.createdAt.toISOString(),
  });
});

router.get("/payments/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetPaymentParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [payment] = await db.select().from(paymentsTable).where(eq(paymentsTable.id, params.data.id));
  if (!payment) {
    res.status(404).json({ error: "Payment not found" });
    return;
  }
  res.json({
    id: payment.id,
    amount: parseFloat(payment.amount),
    currency: payment.currency,
    status: payment.status,
    testResultId: payment.testResultId,
    createdAt: payment.createdAt.toISOString(),
  });
});

export default router;
