import { expect, test, describe } from "vitest";
import request from "supertest";
import app from "../app";

const data = {
  tipo: "Luz",
  numero: "545",
};
const dataError = {
  tipo: "",
  numero: "5432",
};

describe("Route Contratos", () => {
  describe("GET /api/contratos", () => {
    test("should returns 200 status code and a body", async () => {
      const createContrato = await request(app).post("/api/contratos").send(data);
      const response = await request(app).get("/api/contratos");
      expect(response.statusCode).toBe(200);
      expect(response.body).toEqual(createContrato);
    });
  });

  describe("POST /api/contratos", () => {
    test("returns 201 status code and a message", async () => {
      const response = await request(app).post("/api/contratos").send(data);
      expect(response.statusCode).toBe(201);
      expect(response.body.message).toBe("Contrato creado");
    });

    test("returns 400 status code if the body is empty", async () => {
      const response = await request(app).post("/api/contratos").send({});
      expect(response.statusCode).toBe(400);
      expect(response.body.message).toBe("Datos invalidos");
    });

    test("returns 400 status code if the body is invalid", async () => {
      const response = await request(app)
        .post("/api/contratos")
        .send(dataError);
      expect(response.statusCode).toBe(400);
      expect(response.body.message).toBe("Datos invalidos");
    });
  });

  describe("PUT /api/contratos/:id", async () => {
    test("should response with a 200 status code and a message", async () => {
      const response = await request(app).put("/api/contratos/2").send(data);
      expect(response.statusCode).toBe(200);
      expect(response.body.message).toBe("Actualizado correctamente");
    });

    test("returns a 400 status code if the ID is invalid", async () => {
      const response = await request(app).put("/api/contratos/j").send(data);
      expect(response.statusCode).toBe(400);
      expect(response.body.message).toBe("Datos invalidos");
    });

    test("returns a 400 status code if the body is empty", async () => {
      const response = await request(app).put("/api/contratos/8").send({});
      expect(response.statusCode).toBe(400);
      expect(response.body.message).toBe("Datos invalidos");
    });

    test("returns a 400 status code if the body is invalid", async () => {
      const response = await request(app)
        .put("/api/contratos/8")
        .send(dataError);
      expect(response.statusCode).toBe(400);
      expect(response.body.message).toBe("Datos invalidos");
    });
  });

  describe("DELETE /api/contratos/:id", async () => {
    test("returns a 200 status code and a message if the ID is valid", async () => {
      const response = await request(app).delete("/api/contratos/2");
      expect(response.statusCode).toBe(204);
    });

    test("returns a 400 status code and a message if the ID is invalid", async () => {
      const response = await request(app).delete("/api/contratos/j");
      expect(response.statusCode).toBe(400);
      expect(response.body.message).toBe("Datos invalidos");
    });
  });
});
