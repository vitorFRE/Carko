import { router, publicProcedure } from "../../../core/middleware/trpc";

export const healthRouter = router({
  healthCheck: publicProcedure.query(() => {
    return { status: "OK", timestamp: new Date().toISOString() };
  }),
});
