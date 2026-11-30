import { prisma } from "../lib/prisma.ts";
import { Prisma } from "../../generated/prisma/client.ts";
import { AppError } from "../utils/AppError.ts";

const contratoSelect = {
  id: true,
  tipo: true, 
  numero:true,
}

//----------------Obtener todos los contratos--------------
export async function getAllContratos(userID: string) {
  return prisma.contrato.findMany({
    where: {userId: userID},
    select: contratoSelect,
    take: 50,
    orderBy: { id: "desc" },
  });
}

//-----------Obtener contrato por ID------------------
export async function getContratoById(id: number) {
  try {
    return await prisma.contrato.findUnique({ where: { id }, select: contratoSelect }); //Devuelve null si no existe
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      throw new AppError(404, "El contrato no existe");
    }
    throw error;
  }
}

//------------------Crear contrato---------------------
export async function createContrato(dataContrato: Prisma.ContratoCreateInput) {
  try {
    return await prisma.contrato.create({
      data: dataContrato,
      select: contratoSelect,
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      "P2002" === error.code
    ) {
      throw new AppError(409, "Conflicto, contracto existente");
    }
    throw error;
  }
}

//-------------------Editar contrato--------------------
export async function updateContrato(
  id: number, userID: string,
  data: Prisma.ContratoUpdateInput,
) {
  try {
    return await prisma.contrato.update({ where: { id: id, userId: userID }, data, select: contratoSelect });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      throw new AppError(404, "El contrato no existe");
    }
    throw error;
  }
}

//---------------Eliminar contrato-----------------
export async function deleteContrato(id: number, userID: string) {
  try {
    return await prisma.contrato.deleteMany({ where: { id: id, userId: userID }});
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      throw new AppError(404, "El contrato no existe");
    }
    throw error;
  }
}
