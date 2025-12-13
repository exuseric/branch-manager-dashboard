import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import dashboard from "@/routes/dashboard.ts";

const app = new Hono();
app.use("*", cors({ origin: "http://localhost:3000" }));

app.route("/", dashboard);

serve(
  {
    fetch: app.fetch,
    port: 4000,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  },
);
