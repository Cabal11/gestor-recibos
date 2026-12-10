"use client";
import { useState } from "react";

import {
  ColumnDef,
  SortingState,
  flexRender,
  getCoreRowModel,
  VisibilityState,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { columnsContrato } from "./columns";
interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  onDelete?: (id: number) => void;
  onEdit?: (data: TData) => void;
  mostrarEdit: boolean;
}

//Recibe parametros de tipo generico TData y TValue, que representan el tipo de datos y el tipo de valor de las columnas de la tabla. Esto permite que la tabla sea reutilizable para diferentes tipos de datos y valores.
export function DataTable<TData extends { id: number }, TValue>({
  data,
  columns,
  mostrarEdit,
}: DataTableProps<TData, TValue>) {
  
  //Hacer visible el boton editar si mostrarEdit es true
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({
    actions: mostrarEdit,
  });

  const table = useReactTable({
    data,
    columns,
    state: {
      columnVisibility,
    },
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
  });

  
return (
  <div className="w-full overflow-x-auto">
    <div className="min-w-[600px] overflow-hidden rounded-lg border border-border/70">
      <Table className="bg-card">
        {/* Encabezado */}
        <TableHeader className="bg-muted/40">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow
              key={headerGroup.id}
              className="border-b border-border/70 hover:bg-transparent"
            >
              {headerGroup.headers.map((header) => (
                <TableHead
                  key={header.id}
                  className="h-11 px-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground"
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>

        {/* Registros */}
        <TableBody>
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
                className="border-b border-border/60 transition-colors hover:bg-muted/40 data-[state=selected]:bg-accent/50 last:border-0"
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    className="px-4 py-3.5 text-sm text-foreground"
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={columns.length} className="h-32 text-center">
                <div className="flex flex-col items-center justify-center gap-2">
                  <span className="text-sm font-medium text-foreground">
                    No hay registros disponibles
                  </span>

                  <span className="text-xs text-muted-foreground">
                    Registra un nuevo pago para comenzar.
                  </span>
                </div>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  </div>
);

}
