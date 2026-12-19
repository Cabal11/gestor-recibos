import express from "express";
import cors from "cors";
import helmet from "helmet"
import type { Request, Response } from "express";
import { apiReference } from "@scalar/express-api-reference";
import { errorHandler } from "./src/middleware/errorHandler.ts";
import { corsOptions } from "./src/config/cors.ts";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./src/utils/auth.ts";

import pagosRoutes from "./src/routes/pago.route.ts";
import contratosRoutes from "./src/routes/contrato.route.ts";
import { session } from "./src/controllers/session.controller.ts";

const app = express();
app.use(helmet())
app.use(cors(corsOptions));

//Better auth
app.all("/api/auth/*splat", toNodeHandler(auth));

//Middlewares
app.use(express.json({limit: "100kb"}));

//Rutas
app.get("/api/session", session);
app.use("/api", pagosRoutes);
app.use("/api", contratosRoutes);
app.use(errorHandler);

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "Hola mundo " });
});

if (process.env.ENABLE_API_DOCS === "true") {
  app.get("/swagger-output.json", (req, res) => {
    res.sendFile("swagger-output.json", { root: process.cwd() });
  });

  app.use(
    "/docs",
    apiReference({
      spec: {
        url: "/swagger-output.json",
      },
    }),
  );
}

export default app;
