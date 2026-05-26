import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { notifyOwner } from "./_core/notification";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Consultation Routes
  consultations: router({
    create: publicProcedure
      .input(
        z.object({
          name: z.string().min(1, "Name is required"),
          email: z.string().email("Valid email is required"),
          phone: z.string().min(1, "Phone is required"),
          caseType: z.string().min(1, "Case type is required"),
          preferredContactMethod: z.enum(["email", "phone", "both"]),
          message: z.string().min(1, "Message is required"),
        })
      )
      .mutation(async ({ input }) => {
        const result = await db.createConsultation({
          ...input,
          status: "new",
        });

        // Notify owner about new consultation
        try {
          await notifyOwner({
            title: "New Consultation Request",
            content: `${input.name} (${input.email}) submitted a consultation request for ${input.caseType}. Message: ${input.message.substring(0, 100)}...`,
          });
        } catch (error) {
          console.error("Failed to notify owner:", error);
        }

        return result;
      }),

    list: protectedProcedure.query(async () => {
      return await db.getConsultations();
    }),

    getById: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return await db.getConsultationById(input.id);
      }),

    updateStatus: protectedProcedure
      .input(
        z.object({
          id: z.number(),
          status: z.enum(["new", "qualified", "contacted", "closed"]),
        })
      )
      .mutation(async ({ input }) => {
        return await db.updateConsultationStatus(input.id, input.status);
      }),
  }),

  // Blog Routes
  blog: router({
    list: publicProcedure.query(async () => {
      return await db.getBlogPosts();
    }),

    getBySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        return await db.getBlogPostBySlug(input.slug);
      }),
  }),

  // Testimonials Routes
  testimonials: router({
    list: publicProcedure.query(async () => {
      return await db.getTestimonials();
    }),
  }),

  // Attorneys Routes
  attorneys: router({
    list: publicProcedure.query(async () => {
      return await db.getAttorneys();
    }),

    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return await db.getAttorneyById(input.id);
      }),
  }),

  // Practice Areas Routes
  practiceAreas: router({
    list: publicProcedure.query(async () => {
      return await db.getPracticeAreas();
    }),

    getBySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        return await db.getPracticeAreaBySlug(input.slug);
      }),
  }),

  // Case Results Routes
  caseResults: router({
    list: publicProcedure.query(async () => {
      return await db.getCaseResults();
    }),
  }),
});

export type AppRouter = typeof appRouter;
