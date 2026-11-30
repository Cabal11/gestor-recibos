import express from "express";
import * as contratoController from "../controllers/contrato.controller.ts";
import { validate } from "../middleware/validate.ts";
import {
  contratoSchema,
  contratoIdSchema,
} from "../validators/contrato.validator.ts";
import { authMiddleware } from "../middleware/authMiddleware.ts";
const router = express.Router();

//GET
router.get("/contratos", authMiddleware, contratoController.obtenerContratos);
//GET ID
router.get("/contratos/:id", authMiddleware, contratoController.obtenerContrato)
//POST
router.post(
  "/contratos",
  authMiddleware,
  validate(contratoSchema, "body"),
  contratoController.crearContrato,
);
//PUT
router.put(
  "/contratos/:id",
  authMiddleware,
  validate(contratoIdSchema, "params"),
  validate(contratoSchema, "body"),
  contratoController.editarContrato,
);
//DELETE
router.delete(
  "/contratos/:id", authMiddleware,
  validate(contratoIdSchema, "params"),
  contratoController.eliminarContrato,
);

export default router;
