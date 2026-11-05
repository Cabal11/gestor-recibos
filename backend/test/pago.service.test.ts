import { expect, describe, test } from "vitest";
import * as pagosServices from "../src/services/pago.services.ts";
import { AppError } from "../src/utils/AppError.ts";

const data = {
  tipo: "tv",
  fecha: "2026-10-01",
  monto: 18500,
  estado: "Pagado",
};


describe("ROUTE pagos", () => {
  // -----------GET-----------------
  describe("GET /api/pagos", async () => {
    const result = await pagosServices.getAllPago();

    test("it return a list of pagos", () => {
      expect(result.length > 0).toBe(true);
    });
  });

  describe("GET /api/pagos/:id", () => {
    test("should return a pago when ID exists", async () => {
      const result = await pagosServices.getPagoById(29);

      expect(result).not.toBeNull();
      expect(result?.id).toBe(29);
    });

    test("should return null when ID does not exist", async () => {
      const result = await pagosServices.getPagoById(999999);

      expect(result).toBeNull();
    });
  });

  describe("POST /api/pagos", () => {
    test("should create a pago successfully", async () => {
      const result = await pagosServices.createPago(data);

      expect(result).toBeDefined();
      expect(result.id).toBeTypeOf("number");
      expect(result.tipo).toBe(data.tipo);
      expect(Number(result.monto)).toBe(data.monto);
    });

    
  });

  describe("PUT /api/pagos/:id", () => {
    test("should update a pago successfully", async () => {
      const result = await pagosServices.updatePago(29, data);

      expect(result).toBeDefined();
      expect(result.tipo).toBe(data.tipo);
      expect(Number(result.monto)).toBe(data.monto);
    });

    test("should throw an error when ID does not exist", async () => {
      await expect(pagosServices.updatePago(999999, data)).rejects.toBeInstanceOf(AppError)
    });
  });

  describe("DELETE /api/pagos/:id", () => {
    test("should delete a pago successfully", async () => {
      const result = await pagosServices.deletePago(46);

      expect(result).toBeDefined();
      expect(result.id).toBe(46);

      expect(await pagosServices.getPagoById(46)).toBeNull();
    });

    test("should throw an error when ID does not exist", async () => {
      await expect(pagosServices.deletePago(999999)).rejects.toBeInstanceOf(
        AppError,
      );
    });
  });
});
