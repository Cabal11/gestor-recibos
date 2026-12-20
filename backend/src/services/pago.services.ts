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
export async function getAllPago(userId: string) {
  return prisma.pago.findMany({
    where: { userId: userId },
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
export async function updatePago(
  id: number,
  userId: string,
  dataPago: Prisma.PagoUpdateInput,
) {
  // Directo con update, sin consultar antes.
  // Si el id no existe, Prisma lanza el error P2025.
  try {
    return await prisma.pago.update({
      where: { id: id, userId: userId },
      data: dataPago,
      select: pagosSelect,
    });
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
export async function deletePago(id: number, userId: string) {
  // Si el id no existe, Prisma lanza P2025
  try {
    return await prisma.pago.delete({ where: { id: id, userId: userId } });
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

//----------TOP 5 recibos mas caros del mes actual-------------
export async function topRecibosCarosActual(userId: string) {
  const resultado = await prisma.$queryRaw<{
    id: number;
    tipo: string;
    monto: string;
  }>`SELECT id, tipo, monto FROM pago WHERE "userId" = ${userId} 
    AND TO_DATE(fecha, 'YYYY-MM-DD') >= DATE_TRUNC('month', CURRENT_DATE)::date
    AND TO_DATE(fecha, 'YYYY-MM-DD') < DATE_TRUNC('month', CURRENT_DATE)::date + INTERVAL '1 month'
    ORDER BY monto::decimal DESC LIMIT 5`;

  if (!resultado) {
    return 0;
  }
  return resultado;
}

//--------Monto total del mes pasado y actual-------------
export async function monthAll(userId: string) {
  const resultado = await prisma.$queryRaw<
    {
      total_mes_actual: unknown;
      total_mes_pasado: unknown;
    }[]
  >`
  WITH pagos_convertidos AS (
    SELECT
      monto,
      TO_DATE(fecha, 'YYYY-MM-DD') AS fecha_convertida
    FROM pago
    WHERE "userId" = ${userId}
  )

  SELECT
    COALESCE(
      SUM(monto) FILTER (
        WHERE fecha_convertida >= DATE_TRUNC('month', CURRENT_DATE)::date
          AND fecha_convertida < (
            DATE_TRUNC('month', CURRENT_DATE)
            + INTERVAL '1 month'
          )::date
      ), 0
    ) AS total_mes_actual,

    COALESCE(
      SUM(monto) FILTER (
        WHERE fecha_convertida >= (
          DATE_TRUNC('month', CURRENT_DATE)
          - INTERVAL '1 month'
        )::date
          AND fecha_convertida < DATE_TRUNC('month', CURRENT_DATE)::date
      ), 0
    ) AS total_mes_pasado

  FROM pagos_convertidos
`;

  return {
    totalMesActual: Number(resultado[0].total_mes_actual),
    totalMesPasado: Number(resultado[0].total_mes_pasado),
  };
}
