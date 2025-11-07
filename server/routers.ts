import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { getGuestByName, getAllGifts, getGiftById, confirmRsvp } from "./db";
import { sendRsvpConfirmationEmail } from "./email";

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

  // Wedding RSVP procedures
  wedding: router({
    // Get all available gifts
    gifts: router({
      list: publicProcedure.query(async () => {
        return await getAllGifts();
      }),

      // Get a specific gift by ID
      getById: publicProcedure
        .input(z.object({ id: z.number() }))
        .query(async ({ input }) => {
          return await getGiftById(input.id);
        }),
    }),

    // Guest RSVP procedures
    rsvp: router({
      // Search for a guest by name
      findGuest: publicProcedure
        .input(z.object({ name: z.string().min(1) }))
        .query(async ({ input }) => {
          const guest = await getGuestByName(input.name);
          if (!guest) {
            throw new Error("Guest not found");
          }
          return guest;
        }),

      // Confirm RSVP and select a gift
      confirm: publicProcedure
        .input(z.object({
          guestName: z.string().min(1),
          giftId: z.number().nullable(),
        }))
        .mutation(async ({ input }) => {
          try {
            const confirmation = await confirmRsvp(input.guestName, input.giftId);
            
            // Send email notification to owner
            await sendRsvpConfirmationEmail({
              guestName: input.guestName,
              giftName: confirmation.giftName || undefined,
              email: "rodneyqueiroz8@hotmail.com",
            });
            
            return {
              success: true,
              confirmation,
            };
          } catch (error: any) {
            throw new Error(error.message || "Failed to confirm RSVP");
          }
        }),
    }),
  }),
});

export type AppRouter = typeof appRouter;
