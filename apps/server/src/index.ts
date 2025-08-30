import "dotenv/config";
import { trpcServer } from "@hono/trpc-server";
import { createContext } from "./core/middleware/context";
import { appRouter } from "./core/routes";
import { auth } from "./core/services/auth";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";

const app = new Hono();

app.use(logger());
app.use(
  "/*",
  cors({
    origin: process.env.CORS_ORIGIN || "",
    allowMethods: ["GET", "POST", "OPTIONS"],
    allowHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

app.on(["POST", "GET"], "/api/auth/**", (c) => auth.handler(c.req.raw));

app.use(
  "/trpc/*",
  trpcServer({
    router: appRouter,
    createContext: (_opts, context) => {
      return createContext({ context });
    },
  })
);

app.get("/", (c) => {
  return c.json({
    message: "🚀 API is running!",
    version: "1.0.0",
    modules: ["auth", "health", "vehicles"],
  });
});

import { serve } from "@hono/node-server";

serve(
  {
    fetch: app.fetch,
    port: 3000,
  },
  (info) => {
    console.log(`🚀 Server is running on http://localhost:${info.port}`);
    console.log(`📖 Health check: http://localhost:${info.port}/trpc/health.healthCheck`);
    console.log(`🚗 Vehicles API: http://localhost:${info.port}/trpc/vehicles.car.*`);
    console.log(`🔐 Auth API: http://localhost:${info.port}/trpc/auth.*`);
  }
);
