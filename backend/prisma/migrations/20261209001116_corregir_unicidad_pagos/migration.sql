-- DropIndex
DROP INDEX "contrato_tipo_numero_key";

-- DropIndex
DROP INDEX "contrato_userId_key";

-- DropIndex
DROP INDEX "pago_tipo_fecha_monto_key";

-- DropIndex
DROP INDEX "pago_userId_key";

-- CreateIndex
CREATE INDEX "contrato_userId_idx" ON "contrato"("userId");

-- CreateIndex
CREATE INDEX "pago_userId_idx" ON "pago"("userId");
