import express from "express";
import cors from "cors"
import type { Request, Response } from "express";
import { apiReference } from "@scalar/express-api-reference";
import { errorHandler } from "./src/middleware/errorHandler.ts";
import { corsOptions } from "./src/config/cors.ts";
import { toNodeHandler } from "better-auth/node"
import { auth } from "./src/utils/auth.ts";

import pagosRoutes from "./src/routes/pago.route.ts";
import contratosRoutes from "./src/routes/contrato.route.ts";

const app = express();

app.use(cors(corsOptions))

app.all("/api/auth/{*any}", toNodeHandler(auth))

app.use(express.json());
// app.use("/api/users")
app.use("/api", pagosRoutes);
app.use("/api", contratosRoutes);
app.use(errorHandler)

app.get("/", (req: Request, res: Response) => {
  res.json({message: "Hola mundo "});
});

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


export default app;
