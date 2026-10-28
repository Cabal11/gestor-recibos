import type { Response, Request } from "express";
import * as pagoService from "../services/pago.services.ts";

//-----------Obtener todos los datos----------------
export const getPagos = async (req: Request, res: Response) => {
  const data = await pagoService.getAllPago();
  res.status(200).json(data);
};

//--------------Obtener pago-------------------
export const getPago = async (req: Request, res: Response) => {
  //Enviar dato
  const data = await pagoService.getPagoById(Number(req.params.id));
  res.status(200).send({ data });
};

//-----------------Crear nuevo pago-----------------
export const crearPago = async (req: Request, res: Response) => {
 await pagoService.createPago(req.body);

  res.status(201).send({ message: "Guardado correctamente", });
};

//------------------Editar pago----------------------
export const editarPago = async (req: Request, res: Response) => {
  // Update pago at database
  const update = await pagoService.updatePago(Number(req.params.id), req.body);

  res.status(200).send({
    message: "Actualizado correctamente",
    update,
  });
};

// Eliminar pago
export const eliminarPagos = async (req: Request, res: Response) => {
  // Delete pago
  await pagoService.deletePago(Number(req.params.id));
  res.status(204).send();
};
