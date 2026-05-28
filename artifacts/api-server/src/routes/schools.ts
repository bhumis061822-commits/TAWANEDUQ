import { Router, type IRouter } from "express";
import { db, schoolsTable, reviewsTable } from "@workspace/db";
import { eq, sql, ilike, or } from "drizzle-orm";
import { CreateSchoolBody, GetSchoolParams, MatchSchoolsQueryParams, ListSchoolsQueryParams } from "@workspace/api-zod";

const router: IRouter = Router();

async function schoolWithRating(school: typeof schoolsTable.$inferSelect) {
  const reviews = await db.select().from(reviewsTable).where(eq(reviewsTable.schoolId, school.id));
  const reviewCount = reviews.length;
  const averageRating = reviewCount > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviewCount : 0;
  return {
    id: school.id,
    name: school.name,
    city: school.city,
    description: school.description,
    professions: school.professions ?? [],
    website: school.website ?? null,
    phone: school.phone ?? null,
    email: school.email ?? null,
    logoUrl: school.logoUrl ?? null,
    averageRating: Math.round(averageRating * 10) / 10,
    reviewCount,
    createdAt: school.createdAt.toISOString(),
  };
}

router.get("/schools", async (req, res): Promise<void> => {
  const parsed = ListSchoolsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  let schools = await db.select().from(schoolsTable);

  if (parsed.data.profession) {
    const prof = parsed.data.profession.toLowerCase();
    schools = schools.filter(s =>
      (s.professions ?? []).some((p: string) => p.toLowerCase().includes(prof))
    );
  }
  if (parsed.data.city) {
    const city = parsed.data.city.toLowerCase();
    schools = schools.filter(s => s.city.toLowerCase().includes(city));
  }

  const result = await Promise.all(schools.map(schoolWithRating));
  res.json(result);
});

router.post("/schools", async (req, res): Promise<void> => {
  const parsed = CreateSchoolBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [school] = await db.insert(schoolsTable).values(parsed.data).returning();
  res.status(201).json(await schoolWithRating(school));
});

router.get("/schools/match", async (req, res): Promise<void> => {
  const parsed = MatchSchoolsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const professionList = parsed.data.professions.split(",").map(p => p.trim());
  const allSchools = await db.select().from(schoolsTable);

  const matched = allSchools.filter(s =>
    (s.professions ?? []).some((p: string) =>
      professionList.some(prof => p.toLowerCase().includes(prof.toLowerCase()))
    )
  );

  const result = await Promise.all(matched.map(schoolWithRating));

  res.json({
    professions: professionList,
    schools: result,
    unlocked: true,
  });
});

router.get("/schools/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetSchoolParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [school] = await db.select().from(schoolsTable).where(eq(schoolsTable.id, params.data.id));
  if (!school) {
    res.status(404).json({ error: "School not found" });
    return;
  }
  res.json(await schoolWithRating(school));
});

export default router;
