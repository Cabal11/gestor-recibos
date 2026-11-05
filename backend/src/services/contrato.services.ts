import { prisma } from "../lib/prisma.ts";
import { Prisma } from "../../generated/prisma/client.ts";
import { AppError } from "../utils/AppError.ts";

//----------------Obtener todos los contratos--------------
export async function getAllContratos() {
  return prisma.contrato.findMany({
    take: 50,
    orderBy: { id: "desc" },
  });
}

//-----------Obtener contrato por ID------------------
export async function getContratoById(id: number) {
  try {
    return await prisma.contrato.findUnique({ where: { id } }); //Devuelve null si no existe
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
export async function createContrato(data: Prisma.contratoCreateInput) {
  return await prisma.contrato.create({ data });
}

//-------------------Editar contrato--------------------
export async function updateContrato(
  id: number,
  data: Prisma.contratoUpdateInput,
) {
  try {
    return await prisma.contrato.update({ where: { id }, data });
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
export async function deleteContrato(id: number) {
  try {
    return await prisma.contrato.delete({ where: { id } });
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
