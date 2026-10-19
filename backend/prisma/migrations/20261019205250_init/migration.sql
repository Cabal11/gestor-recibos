-- CreateTable
CREATE TABLE "contrato" (
    "id" SERIAL NOT NULL,
    "tipo" TEXT NOT NULL,
    "numero" TEXT NOT NULL,

    CONSTRAINT "contrato_pkey" PRIMARY KEY ("id")
);
