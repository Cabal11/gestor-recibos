import { ColumnDef } from "@tanstack/react-table";
import { UpdatePago } from "@/types/pago.schema";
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
                navigator.clipboard.writeText(concepto.monto.toString() ?? "")
              }
              className="cursor-pointer gap-2 rounded-lg px-2 py-2 text-sm"
            >
              <Copy className="size-4 text-muted-foreground" />
              Copiar el monto
            </DropdownMenuItem>

            <DropdownMenuSeparator className="my-1" />

            <DropdownMenuItem
              onClick={() => onEdit(concepto)}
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
                    Esta acción no se puede deshacer. El registro será eliminado
                    permanentemente del sistema.
                  </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter className="flex-col-reverse gap-2 sm:flex-row">
                  <AlertDialogCancel className="mt-0 h-10 rounded-lg">
                    Cancelar
                  </AlertDialogCancel>

                  <AlertDialogAction
                    onClick={() => onDelete(concepto.id)}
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
