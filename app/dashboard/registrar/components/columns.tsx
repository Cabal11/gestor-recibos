import { ColumnDef } from "@tanstack/react-table";
import { UpdatePago } from "@/shared/pago.schema";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
  AlertDialogTrigger,
  AlertDialog,
} from "@/components/ui/alert-dialog";
// import { Button, AlertDialogTrigger } from "@base-ui/react";
import { Button } from "@/components/ui/button";
import { Pencil, Copy, Trash2 } from "lucide-react";

export const columnsRegistrar = (
  onEdit: (pago: UpdatePago) => void,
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
      const concepto = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8 p-0">
              <span className="sr-only h-4 w-4">Abrir menú</span>
              {/* <MoreHorizontal className="h-4 w-4" /> */}
              <Pencil className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Acciones</DropdownMenuLabel>

            <DropdownMenuItem
              onClick={() =>
                navigator.clipboard.writeText(concepto.monto.toString() ?? "")
              }
            >
              <Copy className="mr-2 h-4 w-4" />
              Copiar el monto
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem onClick={() => onEdit(concepto)}>
              <Pencil className="mr-2 h-4 w-4" />
              Editar
            </DropdownMenuItem>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <DropdownMenuItem
                  onSelect={(e) => e.preventDefault()}
                  className="cursor-pointer text-red-600
    focus:bg-destructive focus:text-red-700
    dark:focus:bg-red-950/40 dark:focus:text-red-400"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Eliminar
                </DropdownMenuItem>
              </AlertDialogTrigger>

              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>
                    ¿Estás seguro de eliminar este registro?
                  </AlertDialogTitle>

                  <AlertDialogDescription>
                    Esta acción no se puede deshacer. El registro será eliminado
                    permanentemente del sistema.
                  </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter>
                  <AlertDialogCancel>Cancelar</AlertDialogCancel>

                  <AlertDialogAction
                    onClick={() => onDelete(concepto.id)}
                    className="bg-destructive text-white hover:bg-red-700"
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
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
