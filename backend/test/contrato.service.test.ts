import { expect, describe, test } from "vitest";
import * as contratoServices from "../src/services/contrato.services.ts";
import { AppError } from "../src/utils/AppError.ts";

type Contrato = {
  tipo: string;
  numero: string;
};
const data = {
  tipo: "tv",
  numero: "4565",
};
const dataUpdate = {
  tipo: "PS5",
  numero: "9099",
};

async function createContrato(contrato: Contrato) {
  return await contratoServices.createContrato(contrato);
}

describe("ROUTE contratos", () => {
  // -----------GET-----------------
  describe("GET /api/contratos", () => {
    test("it return a list of contratos", async () => {
      await createContrato(data);
      const result = await contratoServices.getAllContratos();
      expect(result.length > 0).toBe(true);
    });
  });

  describe("GET /api/contratos/:id", () => {
    test("should return a pago when ID exists", async () => {
      const contratoTest = await createContrato(data);
      const result = await contratoServices.getContratoById(contratoTest.id);

      expect(result).not.toBeNull();
      expect(result?.id).toBe(contratoTest.id);
    });

    test("should return null when ID does not exist", async () => {
      const result = await contratoServices.getContratoById(999999);

      expect(result).toBeNull();
    });
  });

  describe("POST /api/contratos", () => {
    test("should create a contrato successfully", async () => {
      const result = await contratoServices.createContrato(data);

      expect(result).toBeDefined();
      expect(result.id).toBeTypeOf("number");
      expect(result.tipo).toBe(data.tipo);
      expect(result.numero).toBe(data.numero);
    });

    test("should throw error when the data existed", async () => {
      await createContrato(data);
      await expect(contratoServices.createContrato(data)).rejects.instanceOf(
        AppError
      );
    });
  });

  describe("PUT /api/contratos/:id", () => {
    test("should update a contrato successfully", async () => {
      const contratoTest = await createContrato(data);
      const result = await contratoServices.updateContrato(
        contratoTest.id,
        dataUpdate,
      );

      expect(result).toBeDefined();
      expect(result.tipo).toBe(dataUpdate.tipo);
      expect(result.numero).toBe(dataUpdate.numero);
    });

    test("should throw an error when ID does not exist", async () => {
      await expect(
        contratoServices.updateContrato(999999, dataUpdate),
      ).rejects.toBeInstanceOf(AppError);
    });
  });

  describe("DELETE /api/contratos/:id", () => {
    test("should delete a contrato successfully", async () => {
      const contratoTest = await createContrato(data);
      const result = await contratoServices.deleteContrato(contratoTest.id);

      expect(result).toBeDefined();
      expect(result.id).toBe(contratoTest.id);

      expect(
        await contratoServices.getContratoById(contratoTest.id),
      ).toBeNull();
    });

    test("should throw an error when ID does not exist", async () => {
      await expect(
        contratoServices.deleteContrato(999999),
      ).rejects.toBeInstanceOf(AppError);
    });
  });
});
