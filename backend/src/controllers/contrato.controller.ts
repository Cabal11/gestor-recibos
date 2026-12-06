import type { Request, Response } from "express";
import * as contratoService from "../services/contrato.services.ts";

//-------------Obtener todos los registros-------------------
export const obtenerContratos = async (req: Request, res: Response) => {
  const userID = req.user!.id;
  // Consultar lista de contratos
  const listContratos = await contratoService.getAllContratos(userID);

  res.status(200).json(listContratos);
};

//------------------Obtener un registro-------------------------
export const obtenerContrato = async (req: Request, res: Response) => {
  // Obtener contrato
  const data = await contratoService.getContratoById(Number(req.params.id));

  res.status(200).json(data);
};

//--------------------Crear nuevo registro-----------------------
export const crearContrato = async (req: Request, res: Response) => {
  const userID = req.user!.id;
  console.log("user ", userID)
  console.log("body ", req.body)
 try {
   const data = await contratoService.createContrato({
     ...req.body,
     userId: userID,
   });
   res.status(201).json(data);
 } catch (error) {
  console.error(error)
 }
};

//---------------------Editar contrato------------------------------
export const editarContrato = async (req: Request, res: Response) => {
  //Validar que exista y actualizar
  const userID = req.user!.id;
  const data = await contratoService.updateContrato(
    Number(req.params.id),
    userID,
    req.body,
  );

  res.status(200).json({
    message: "Actualizado correctamente",
    data: data,
  });
};

//-----------------------Eliminar registro------------------------
export const eliminarContrato = async (req: Request, res: Response) => {
  // Validar el ID y eliminarlo
  const userID = req.user!.id;
  await contratoService.deleteContrato(Number(req.params.id), userID);

  res.status(204).send();
};
