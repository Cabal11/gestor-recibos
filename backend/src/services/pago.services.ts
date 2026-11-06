import { Prisma } from "../../generated/prisma/client.ts";
import { prisma } from "../lib/prisma.ts";
import { AppError } from "../utils/AppError.ts";

//------------Obtener todos los pagos-----------
export async function getAllPago() {
  return prisma.pago.findMany({
    take: 50,
    orderBy: { id: "desc" },
  });
}

// ---------- Obtener un pago ----------
export async function getPagoById(id: number) {
  try {
    return await prisma.pago.findUnique({ where: { id } }); //Devuelve null si no existe
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      throw new AppError(404, "El pago no existe");
    }
    throw error;
  }
}

//------------Crear pago---------------
export async function createPago(data: Prisma.PagoCreateInput) {
  try {
    return await prisma.pago.create({ data });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      "P2002" === error.code
    ) {
      throw new AppError(409, "Conflicto, pago existente");
    }
    throw error;
  }
}

// ---------- UPDATE ----------
export async function updatePago(id: number, data: Prisma.PagoUpdateInput) {
  // Directo con update, sin consultar antes.
  // Si el id no existe, Prisma lanza el error P2025.
  try {
    return await prisma.pago.update({ where: { id }, data });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      throw new AppError(404, "El pago no existe");
    }
    throw error;
  }
}

// ---------- DELETE ----------
export async function deletePago(id: number) {
  // Si el id no existe, Prisma lanza P2025
  try {
    return await prisma.pago.delete({ where: { id } });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      throw new AppError(404, "El pago no existe");
    }
    throw error;
  }
}
