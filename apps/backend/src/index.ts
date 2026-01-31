import { Elysia } from "elysia";
import cors from "@elysiajs/cors";
import { betterAuthModule } from "./config/auth";

const app = new Elysia()
  .use(
    cors({
      origin: "http://localhost:3001",
      methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
      credentials: true,
      allowedHeaders: ["Content-Type", "Authorization"],
    }),
  )
  .use(betterAuthModule)
  .get("/", () => "")
  .get("/health", () => "Healthy")
  .listen(3333);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);
