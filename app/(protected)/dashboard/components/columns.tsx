"use client";
import { Copy, Pencil, Trash2 } from "lucide-react";
import { ColumnDef } from "@tanstack/react-table";
import { createColumnHelper } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
import { UpdatePago } from "@/types/pago.schema";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
// export type Payment = {
//   id: number;
//   tipo: string;
//   fecha: string;
//   monto: number;
//   estado: string;
// };

export type Contratos = {
  id: number;
  tipo: string;
  numero: number;
};

//Usar para actualizar en el historial
//https://ui.shadcn.com/docs/components/radix/field

export const columnsContrato: ColumnDef<Contratos>[] = [
  {
    accessorKey: "tipo",
    header: "Tipo de contrato",
  },
  {
    accessorKey: "numero",
    header: "Número de contrato",
  },
];

// export const columns: ColumnDef<Payment>[] = [
//   {
//     accessorKey: "tipo",
//     header: "Tipo de recibo",
//   },
//   {
//     accessorKey: "fecha",
//     header: "Fecha",
//   },
//   {
//     accessorKey: "monto",
//     header: () => <div>Monto</div>,
//     cell: ({ row }) => {
//       const amount = parseFloat(row.getValue("monto"));
//       const formatted = Intl.NumberFormat("es-CR", {
//         style: "currency",
//         currency: "CRC",
//       }).format(amount);

//       return <div className="font-medium">{formatted}</div>;
//     },
//   },
//   {
//     accessorKey: "estado",
//     header: "Estado",
//   },
//   {
//     id: "actions",
//     cell: ({ row }) => {
//       const payment = row.original;

//       return (
//         <DropdownMenu>
//           <DropdownMenuTrigger asChild>
//             <Button variant="outline" size="icon" className="h-8 w-8 p-0">
//               <span className="sr-only">Open menu</span>
//               {/* <MoreHorizontal className="h-4 w-4" /> */}
//               <Pencil className="h-4 w-4" />
//             </Button>
//           </DropdownMenuTrigger>
//           <DropdownMenuContent align="end">
//             <DropdownMenuLabel>Acciones</DropdownMenuLabel>
//             <DropdownMenuItem
//               onClick={() =>
//                 navigator.clipboard.writeText(payment.id.toString())
//               }
//             >
//               Copy payment ID
//             </DropdownMenuItem>
//             <DropdownMenuSeparator />
//             <DropdownMenuItem>Editar</DropdownMenuItem>
//             <DropdownMenuItem>Eliminar</DropdownMenuItem>
//           </DropdownMenuContent>
//         </DropdownMenu>
//       );
//     },
//   },
// ];

export const columnsHistorial = (
  onEdit: (payment: UpdatePago) => void,
  onDelete: (id: number) => void,
): ColumnDef<UpdatePago>[] => [
  {
    accessorKey: "tipo",
    header: "Concepto",
  },
  {
    accessorKey: "fecha",
    header: "Fecha de pago",
  },
  {
    accessorKey: "monto",
    header: () => <div>Monto</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("monto"));
      const formatted = Intl.NumberFormat("es-CR", {
        style: "currency",
        currency: "CRC",
      }).format(amount);

      return <div className="font-medium">{formatted}</div>;
    },
  },
  {
    accessorKey: "estado",
    header: "Estado",
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const payment = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="size-8 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <span className="sr-only">Abrir menú</span>
              <Pencil className="size-4" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            className="w-48 rounded-xl border-border/70 p-1.5 shadow-lg"
          >
            <DropdownMenuLabel className="px-2 py-1.5 text-xs font-medium text-muted-foreground">
              Acciones
            </DropdownMenuLabel>

            <DropdownMenuItem
              onClick={() =>
                navigator.clipboard.writeText(payment.monto.toString() ?? "")
              }
              className="cursor-pointer gap-2 rounded-lg px-2 py-2 text-sm"
            >
              <Copy className="size-4 text-muted-foreground" />
              Copiar monto
            </DropdownMenuItem>

            <DropdownMenuSeparator className="my-1" />

            <DropdownMenuItem
              onClick={() => onEdit(payment)}
              className="cursor-pointer gap-2 rounded-lg px-2 py-2 text-sm"
            >
              <Pencil className="size-4 text-muted-foreground" />
              Editar
            </DropdownMenuItem>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <DropdownMenuItem
                  onSelect={(e) => e.preventDefault()}
                  className="cursor-pointer gap-2 rounded-lg px-2 py-2 text-sm text-destructive focus:bg-destructive/10 focus:text-destructive"
                >
                  <Trash2 className="size-4" />
                  Eliminar
                </DropdownMenuItem>
              </AlertDialogTrigger>

              <AlertDialogContent className="w-[calc(100%-2rem)] max-w-md rounded-xl border-border/70 p-6 shadow-xl">
                <AlertDialogHeader>
                  <AlertDialogTitle className="text-lg font-semibold tracking-tight">
                    ¿Estás seguro de eliminar este registro?
                  </AlertDialogTitle>

                  <AlertDialogDescription className="text-sm leading-relaxed text-muted-foreground">
                    Esta acción no se puede deshacer. El pago será eliminado
                    permanentemente del sistema.
                  </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter className="flex-col-reverse gap-2 sm:flex-row">
                  <AlertDialogCancel className="mt-0 h-10 rounded-lg">
                    Cancelar
                  </AlertDialogCancel>

                  <AlertDialogAction
                    onClick={() => onDelete(payment.id)}
                    className="h-10 rounded-lg bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  >
                    <Trash2 className="mr-2 size-4" />
                    Eliminar
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
