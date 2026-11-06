/*
  Warnings:

  - You are about to drop the `contrato` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `pago` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "EstadoPago" AS ENUM ('pagado', 'pendiente', 'vencido');

-- DropTable
DROP TABLE "contrato";

-- DropTable
DROP TABLE "pago";

-- CreateTable
CREATE TABLE "Contrato" (
    "id" SERIAL NOT NULL,
    "tipo" TEXT NOT NULL,
    "numero" TEXT NOT NULL,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Contrato_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Pago" (
    "id" SERIAL NOT NULL,
    "tipo" TEXT NOT NULL,
    "fecha" TEXT NOT NULL,
    "monto" DECIMAL(10,2) NOT NULL,
    "estado" TEXT NOT NULL DEFAULT 'Pendiente',
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Pago_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Contrato_tipo_numero_key" ON "Contrato"("tipo", "numero");

-- CreateIndex
CREATE UNIQUE INDEX "Pago_tipo_fecha_monto_key" ON "Pago"("tipo", "fecha", "monto");
