import { router } from "../middleware/trpc";
import { authRouter } from "../../modules/auth/routes";
import { healthRouter } from "../../modules/health/routes";
import { vehiclesRouter } from "../../modules/vehicles/routes";

export const appRouter = router({
  auth: authRouter,
  health: healthRouter,
  vehicles: vehiclesRouter,
});

export type AppRouter = typeof appRouter;
