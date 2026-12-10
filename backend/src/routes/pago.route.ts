import express from "express";
import * as pagoController from "../controllers/pago.controller.ts";
import { validate } from "../middleware/validate.ts";
import { pagosSchema, pagosIdSchema } from "../validators/pagos.validator.ts";
import { authMiddleware } from "../middleware/authMiddleware.ts";

const router = express.Router();

//GET
router.get("/top-recibos", authMiddleware, pagoController.topRecibos)
router.get("/meses-monto-total", authMiddleware, pagoController.montoTotalMeses)
router.get("/pagos", authMiddleware, pagoController.getPagos);
//GET ID
router.get("/pagos/:id", authMiddleware, pagoController.getPago);
//POST
router.post(
  "/pagos",
  authMiddleware,
  validate(pagosSchema, "body"),
  pagoController.crearPago,
);
//PUT
router.put(
  "/pagos/:id",
  authMiddleware,
  validate(pagosIdSchema, "params"),
  validate(pagosSchema, "body"),
  pagoController.editarPago,
);
//DELETE
router.delete(
  "/pagos/:id",
  authMiddleware,
  validate(pagosIdSchema, "params"),
  pagoController.eliminarPagos,
);

export default router;
