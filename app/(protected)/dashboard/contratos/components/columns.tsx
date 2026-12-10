import { ColumnDef } from "@tanstack/react-table";
import { ContratoUpdate } from "@/types/contrato.schema";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Copy, Pencil, Trash2 } from "lucide-react";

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

export const columnsContrato = (
  onEdit: (contrato: ContratoUpdate) => void,
  onDelete: (id: number) => void,
): ColumnDef<ContratoUpdate>[] => [
  {
    accessorKey: "tipo",
    header: "Tipo de categoría",
  },
  {
    accessorKey: "numero",
    header: "Número de categoría",
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const contrato = row.original;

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
            className="w-52 rounded-xl border-border/70 p-1.5 shadow-lg"
          >
            <DropdownMenuLabel className="px-2 py-1.5 text-xs font-medium text-muted-foreground">
              Acciones
            </DropdownMenuLabel>

            <DropdownMenuItem
              onClick={() =>
                navigator.clipboard.writeText(contrato.numero ?? "")
              }
              className="cursor-pointer gap-2 rounded-lg px-2 py-2 text-sm"
            >
              <Copy className="size-4 text-muted-foreground" />
              Copiar número de categoría
            </DropdownMenuItem>

            <DropdownMenuSeparator className="my-1" />

            <DropdownMenuItem
              onClick={() => onEdit(contrato)}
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
                    Esta acción no se puede deshacer. El contrato será eliminado
                    permanentemente del sistema.
                  </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter className="flex-col-reverse gap-2 sm:flex-row">
                  <AlertDialogCancel className="mt-0 h-10 rounded-lg">
                    Cancelar
                  </AlertDialogCancel>

                  <AlertDialogAction
                    onClick={() => onDelete(contrato.id)}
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
