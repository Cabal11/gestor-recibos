import { prisma } from "../lib/prisma.ts";

//export const obtenerPagos = async () => {
//   return prisma.pago.findMany();
// };

// export const obtenerPagoPorId = async (id: number) => {
//   return prisma.pago.findUnique({
//     where: { id },
//   });
// };

export const getAllContratos  = async () => {

}

async function main() {
  const contrato = await prisma.contrato.create({
    data: {
      tipo: "Agua",
      numero: "754",
    },
  });
  console.log("Creado contrato: ", contrato);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
