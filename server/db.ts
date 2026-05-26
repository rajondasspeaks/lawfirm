import { eq, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, consultations, InsertConsultation, blogPosts, testimonials, attorneys, practiceAreas, caseResults } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Consultation Functions
export async function createConsultation(data: InsertConsultation) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  const result = await db.insert(consultations).values(data);
  return result;
}

export async function getConsultations() {
  const db = await getDb();
  if (!db) {
    return [];
  }

  return await db.select().from(consultations).orderBy(desc(consultations.createdAt));
}

export async function getConsultationById(id: number) {
  const db = await getDb();
  if (!db) {
    return undefined;
  }

  const result = await db.select().from(consultations).where(eq(consultations.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateConsultationStatus(id: number, status: 'new' | 'qualified' | 'contacted' | 'closed') {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  return await db.update(consultations).set({ status }).where(eq(consultations.id, id));
}

// Blog Functions
export async function getBlogPosts() {
  const db = await getDb();
  if (!db) {
    return [];
  }

  return await db.select().from(blogPosts).orderBy(desc(blogPosts.publishedAt));
}

export async function getBlogPostBySlug(slug: string) {
  const db = await getDb();
  if (!db) {
    return undefined;
  }

  const result = await db.select().from(blogPosts).where(eq(blogPosts.slug, slug)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Testimonial Functions
export async function getTestimonials() {
  const db = await getDb();
  if (!db) {
    return [];
  }

  return await db.select().from(testimonials).orderBy(desc(testimonials.createdAt));
}

// Attorney Functions
export async function getAttorneys() {
  const db = await getDb();
  if (!db) {
    return [];
  }

  return await db.select().from(attorneys);
}

export async function getAttorneyById(id: number) {
  const db = await getDb();
  if (!db) {
    return undefined;
  }

  const result = await db.select().from(attorneys).where(eq(attorneys.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Practice Area Functions
export async function getPracticeAreas() {
  const db = await getDb();
  if (!db) {
    return [];
  }

  return await db.select().from(practiceAreas);
}

export async function getPracticeAreaBySlug(slug: string) {
  const db = await getDb();
  if (!db) {
    return undefined;
  }

  const result = await db.select().from(practiceAreas).where(eq(practiceAreas.slug, slug)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Case Result Functions
export async function getCaseResults() {
  const db = await getDb();
  if (!db) {
    return [];
  }

  return await db.select().from(caseResults);
}
