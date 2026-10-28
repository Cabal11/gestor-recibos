import type { Request, Response } from "express";
import * as contratoService from "../services/contrato.services.ts";

//-------------Obtener todos los registros-------------------
export const obtenerContratos = async (req: Request, res: Response) => {
  // Consultar lista de contratos
  const listContratos = await contratoService.getAllContratos();

  res.status(200).send(listContratos);
};

//------------------Obtener un registro-------------------------
export const obtenerContrato = async (req: Request, res: Response) => {
  // Obtener contrato
  const data = await contratoService.getContratoById(Number(req.params.id));

  res.status(200).send({ data });
};

//--------------------Crear nuevo registro-----------------------
export const crearContrato = async (req: Request, res: Response) => {
  await contratoService.createContrato(req.body);
  res.status(201).send({ message: "Contrato creado" });
};

//---------------------Editar contrato------------------------------
export const editarContrato = async (req: Request, res: Response) => {
  //Validar que exista y actualizar
  const data = await contratoService.updateContrato(
    Number(req.params.id),
    req.body,
  );

  res.status(200).send({
    message: "Actualizado correctamente",
    data: data,
  });
};

//-----------------------Eliminar registro------------------------
export const eliminarContrato = async (req: Request, res: Response) => {
  // Validar el ID y eliminarlo
  await contratoService.deleteContrato(Number(req.params.id));

  res.status(204).send();
};
