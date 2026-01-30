import { Hono } from "hono";
import { cors } from "hono/cors";
import pictoRoutes from "./routes/picto";

type Bindings = {
  AI_GATEWAY_API_KEY: string;
  AI_MODEL: string;
  TAVILY_API_KEY: string;
};

const app = new Hono<{ Bindings: Bindings }>();

app.use("*", cors());

app.get("/health", (c) => c.json({ status: "ok" }));

app.route("/v1", pictoRoutes);

export default app;
