import cors from "cors"

const allowedOrigins = [
  process.env.FRONTEND_URL,
  process.env.FRONTEND_URL_DEV].filter((origin): origin is string => Boolean(origin));

export const corsOptions: cors.CorsOptions = {
  origin: (origin, callback) => {
    // Permite solicitudes sin Origin, como ciertos clientes
    // de servidor o herramientas de desarrollo.
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error("Origen no permitido por CORS"));
  },

  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],

  allowedHeaders: ["Content-Type", "Authorization"],

  credentials: true,

  optionsSuccessStatus: 204,
};
