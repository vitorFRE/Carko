import { z } from "zod";
import { router, protectedProcedure } from "../../../core/middleware/trpc";
import { carService } from "../services/car.service";
import { createCarSchema, updateCarSchema } from "../validation/car";

export const carRouter = router({
  create: protectedProcedure.input(createCarSchema).mutation(async ({ input, ctx }) => {
    return await carService.create(ctx.session.user.id, input);
  }),

  findAll: protectedProcedure.query(async ({ ctx }) => {
    return await carService.findAll(ctx.session.user.id);
  }),

  findById: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input, ctx }) => {
      return await carService.findById(input.id, ctx.session.user.id);
    }),

  update: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        data: updateCarSchema,
      })
    )
    .mutation(async ({ input, ctx }) => {
      return await carService.update(input.id, ctx.session.user.id, input.data);
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      return await carService.delete(input.id, ctx.session.user.id);
    }),
});
