import { expect, describe, test } from "vitest";
import request from "supertest";
import app from "../app.ts";

//crear variable de objetos bueno y malo y pasarlo a los test
//post y put incluir que valide body invalid
const data = {
  tipo: "Pago de electricidad",
  fecha: "2026-10-01",
  monto: 18500,
  estado: "Pagado",
};


const dataError = {
  tipo: "Pago de electricidad",
  fecha: "2026-10-01",
  monto: "18500",
  estado: "Pagado",
};


describe("Route pagos", () => {
  describe("GET pagos /api/pagos", async () => {
    const response = await request(app).get("/api/pagos");

    test("should response with a 200 status code and a body", () => {
      expect(response.statusCode).toBe(200);
      expect(response.body).toEqual(data);
    });
  });

  describe("POST pagos /pagos", () => {
    test("should response with a 201 status code and a message", async () => {
      const response = await request(app).post("/api/pagos").send(data);
      expect(response.statusCode).toBe(201);
      expect(response.body.message).toBe("Guardado correctamente");
    });

    test("returns 400 status code and a message if the body is empty", async () => {
      const response = await request(app).post("/api/pagos").send({});
      expect(response.statusCode).toBe(400);
      expect(response.body.message).toBe("Datos invalidos");
    });

    test("returns 400 status code and a message if the body is invalid", async () => {
      const response = await request(app).post("/api/pagos").send(dataError);
      expect(response.statusCode).toBe(400);
      expect(response.body.message).toBe("Datos invalidos");
    });
  });

  // ------------UPDATE-------------------
  describe("PUT /api/pagos/:id", () => {
    test("should response with a 200 status code and a message", async () => {
      const response = await request(app).put("/api/pagos/2").send(data);
      expect(response.statusCode).toBe(200);
      expect(response.body.message).toBe("Actualizado correctamente");
    });

    test("it will return a 400 status code if the ID is invalid", async () => {
      const response = await request(app).put("/api/pagos/j").send(data);
      expect(response.statusCode).toBe(400);
      expect(response.body.message).toBe("Datos invalidos");
    });

    test("it will return a 400 status code if the body is empty", async () => {
      const response = await request(app).put("/api/pagos/8").send({});
      expect(response.statusCode).toBe(400);
      expect(response.body.message).toBe("Datos invalidos");
    });

    test("returns a 400 status code if the body is invalid", async () => {
      const response = await request(app).put("/api/pagos/8").send(dataError);
      expect(response.statusCode).toBe(400);
      expect(response.body.message).toBe("Datos invalidos");
    });
    test("it returns a 404 status code and a message if the ID not exist", async () => {
      const response = await request(app).put("/api/pagos/5");
      expect(response.statusCode).toBe(404);
      expect(response.body.message).toBe("El pago no existe");
    });
  });


  // -------------DELETE--------------
  describe("DELETE /api/pagos/:id", () => {
    test("should returns a 200 status code and a message if the ID is valid", async () => {
      const response = await request(app).delete("/api/pagos/2");
      expect(response.statusCode).toBe(204);
    });

    test("it returns a 400 status code and a message if the ID is invalid", async () => {
      const response = await request(app).delete("/api/pagos/j");
      expect(response.statusCode).toBe(400);
      expect(response.body.message).toBe("Datos invalidos");
    });

    test("it returns a 404 status code and a message if the ID not exist", async () => {
      const response = await request(app).delete("/api/pagos/5");
      expect(response.statusCode).toBe(404);
      expect(response.body.message).toBe("El pago no existe");
    });
  });
});
