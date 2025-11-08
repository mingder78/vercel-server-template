// server.ts
import { Elysia } from "elysia";
import { swagger } from "@elysiajs/swagger";

// Create Elysia app
const app = new Elysia()
  .use(swagger({
    documentation: {
      info: {
        title: "Bun + Elysia + Swagger",
        version: "1.0.0",
        description: "Running via Bun.serve()",
      },
    },
  }))
  .get("/api/hello", () => ({ message: "Hello from Elysia" }));

// Use Bun's native HTTP server
const server = Bun.serve({
  port: 3000,
  fetch: app.fetch, // Elysia fetch handler
});

console.log(`🚀 Bun server running on http://localhost:${server.port}`);
console.log(`📜 Swagger UI available at http://localhost:${server.port}/swagger`);

