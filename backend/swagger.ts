import swaggerAutoGen from "swagger-autogen";

const doc = {
  openapi: "3.0.0",
  info: {
    title: "API Pagos",
    description: "API REST para la gestion de pagos y recibos de los usuarios",
    version: "1.0.0",
  },
  servers: [
    {
      url: process.env.BETTER_AUTH_URL,
      description: "Desarrollo produccion",
    },
    {
      url: process.env.URL_LOCAL,
      description: "Desarrollo local",
    },
  ],
};

const outputFile = "./swagger-output.json";
const endpointsFiles = ["src/routes/*.ts"];

swaggerAutoGen(outputFile, endpointsFiles, doc);
