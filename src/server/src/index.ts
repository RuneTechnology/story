import { Effect } from "effect";
import { Hono } from "hono";

const app = new Hono();

app.get("/", async (c) => {
  const payload = await Effect.runPromise(
    Effect.succeed({ message: "Story server is running" }),
  );

  return c.json(payload);
});

app.get("/health", (c) => c.json({ status: "ok" }));

const port = Number(Bun.env.PORT ?? 3000);

export default {
  port,
  fetch: app.fetch,
};

Effect.runSync(
  Effect.logInfo(`Story API listening on http://localhost:${port}`),
);
