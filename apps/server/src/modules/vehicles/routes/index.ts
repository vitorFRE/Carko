import { router } from "../../../core/middleware/trpc";
import { carRouter } from "./car.router";

export const vehiclesRouter = router({
  car: carRouter,
});

export type VehiclesRouter = typeof vehiclesRouter;
