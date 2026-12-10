import type { Response, Request } from "express";
import * as pagoService from "../services/pago.services.ts";

//-----------Obtener todos los datos----------------
export const getPagos = async (req: Request, res: Response) => {
  const userID = req.user!.id
  const data = await pagoService.getAllPago(userID);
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
  const userID = req.user!.id;
  console.log("body create: ", req.body)
 await pagoService.createPago({...req.body, userId: userID});

  res.status(201).send({ message: "Guardado correctamente", });
};

//------------------Editar pago----------------------
export const editarPago = async (req: Request, res: Response) => {
  // Update pago at database
  const userID = req.user!.id;
  const update = await pagoService.updatePago(Number(req.params.id), userID, req.body);

  res.status(200).send({
    message: "Actualizado correctamente",
    update,
  });
};

//-----------Eliminar pago--------------------
export const eliminarPagos = async (req: Request, res: Response) => {
  // Delete pago
  const userID = req.user!.id;
  await pagoService.deletePago(Number(req.params.id), userID);
  res.status(204).send();
};


//----------Cantidad total mes actual y pasado---------------
export const montoTotalMeses = async (req: Request, res: Response) => {
  const userID = req.user!.id;
  const data = await pagoService.monthAll(userID);
  res.status(200).send(data)
}

//----------Top 5 recibos mas caros---------------
export const topRecibos = async (req: Request, res: Response) => {
  const userID = req.user!.id;
  const data = await pagoService.topRecibosCarosActual(userID);
  res.status(200).send(data);
};