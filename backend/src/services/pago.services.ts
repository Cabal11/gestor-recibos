import { Prisma } from "../../generated/prisma/client.ts";
import { prisma } from "../lib/prisma.ts";
import { AppError } from "../utils/AppError.ts";

const pagosSelect = {
  id: true,
  tipo: true,
  fecha: true,
  monto: true,
  estado: true,
};

//------------Obtener todos los pagos-----------
export async function getAllPago() {
  return prisma.pago.findMany({
    select: pagosSelect,
    take: 50,
    orderBy: { id: "desc" },
  });
}

// ---------- Obtener un pago ----------
export async function getPagoById(id: number) {
  try {
    return await prisma.pago.findUnique({ where: { id }, select: pagosSelect }); //Devuelve null si no existe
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
export async function createPago(dataPago: Prisma.PagoCreateInput) {
  try {
    return await prisma.pago.create({ data: dataPago, select: pagosSelect });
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
export async function updatePago(id: number, dataPago: Prisma.PagoUpdateInput) {
  // Directo con update, sin consultar antes.
  // Si el id no existe, Prisma lanza el error P2025.
  try {
    return await prisma.pago.update({ where: { id }, data: dataPago, select: pagosSelect });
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
