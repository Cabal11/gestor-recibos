-- CreateTable
CREATE TABLE "pago" (
    "id" SERIAL NOT NULL,
    "tipo" TEXT NOT NULL,
    "fecha" TEXT NOT NULL,
    "monto" DECIMAL(65,30) NOT NULL,
    "estado" TEXT NOT NULL,

    CONSTRAINT "pago_pkey" PRIMARY KEY ("id")
);
