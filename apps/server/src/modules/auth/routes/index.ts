import { router, publicProcedure } from "../../../core/middleware/trpc";

export const authRouter = router({
  // Rotas de autenticação serão adicionadas aqui
  status: publicProcedure.query(() => {
    return { message: "Auth module is working" };
  }),
});
