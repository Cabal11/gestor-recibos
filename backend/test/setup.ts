import { beforeEach, afterAll } from "vitest";
import {prisma} from "../src/lib/prisma.ts";

beforeEach(async () => {
  await prisma.pago.deleteMany();
  await prisma.contrato.deleteMany();
});

afterAll(async () => {
  await prisma.$disconnect();
});
