import { expect, describe, test } from "vitest";
import * as pagosServices from "../src/services/pago.services.ts";
import { AppError } from "../src/utils/AppError.ts";

type Pago = {
  id?: number;
  tipo: string;
  fecha: string;
  monto: number;
  estado: string;
};

const data = {
  tipo: "TV",
  fecha: "2026-10-01",
  monto: 18500,
  estado: "Pagado",
};
const dataUpdate = {
  tipo: "Wifi",
  fecha: "2026-11-01",
  monto: 1500,
  estado: "Vencido",
};
const dataError = {
  tipo: "Luz",
  fecha: "2026-10-01",
  monto: 18500,
  estado: "Pagado",
};

async function createPago(data: Pago) {
  return await pagosServices.createPago(data);
}

describe("ROUTE pagos", () => {
  // -----------GET-----------------
  describe("GET /api/pagos", () => {
    test("it return a list of pagos", async () => {
      await createPago(data);
      const result = await pagosServices.getAllPago();
      expect(result.length > 0).toBe(true);
    });
  });

  describe("GET /api/pagos/:id", () => {
    test("should return a pago when ID exists", async () => {
      const newPago = await createPago(data);

      const result = await pagosServices.getPagoById(newPago.id);

      expect(result).not.toBeNull();
      expect(result?.id).toBe(newPago.id);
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

    test("should throw error when the data existed", async () => {
      await createPago(data);
      await expect(pagosServices.createPago(data)).rejects.instanceOf(AppError);
    });
  });

  describe("PUT /api/pagos/:id", () => {
    test("should update a pago successfully", async () => {
      const newPago = await createPago(data);
      const result = await pagosServices.updatePago(newPago.id, dataUpdate);

      expect(result).toBeDefined();
      expect(result.tipo).toBe(dataUpdate.tipo);
      expect(Number(result.monto)).toBe(dataUpdate.monto);
    });

    test("should throw an error when ID does not exist", async () => {
      await expect(
        pagosServices.updatePago(999999, data),
      ).rejects.toBeInstanceOf(AppError);
    });
  });

  describe("DELETE /api/pagos/:id", () => {
    test("should delete a pago successfully", async () => {
      const newPago = await createPago(data);
      const result = await pagosServices.deletePago(newPago.id);

      expect(result).toBeDefined();
      expect(result.id).toBe(newPago.id);

      expect(await pagosServices.getPagoById(newPago.id)).toBeNull();
    });

    test("should throw an error when ID does not exist", async () => {
      await expect(pagosServices.deletePago(999999)).rejects.toBeInstanceOf(
        AppError,
      );
    });
  });
});
