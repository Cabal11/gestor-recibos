import { expect, describe, test } from "vitest";
import { Request } from "supertest";
import app from "../app.ts";
import * as pagosServices from "../src/services/pago.ts";

describe("ROUTE pagos", () => {
  // -----------GET-----------------
  describe("GET /api/pagos", async () => {
    const result = await pagosServices.getAllPago();
    test("it return a list of pagos", () => {
      expect(result.length > 0).toBe(true);
    });
  });
});
