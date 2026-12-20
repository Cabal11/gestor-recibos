// components/mode-toggle.tsx
"use client";

import { Check, Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

export function ModeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    // SidebarMenu > SidebarMenuItem > SidebarMenuButton: así el botón mide 32 px
    // al colapsar y queda alineado con el resto de ítems del sidebar
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              aria-label="Cambiar apariencia"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              {/* Contenedor relative: el icono absoluto se posiciona respecto a él
                  y no respecto al SidebarMenuItem */}
              <span className="relative flex size-4 shrink-0 items-center justify-center">
                <Sun className="size-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute size-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              </span>
              <span>Apariencia</span>
            </SidebarMenuButton>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="start"
            side="right"
            sideOffset={8}
            className="min-w-44 rounded-xl p-1.5"
          >
            <DropdownMenuItem
              onClick={() => setTheme("light")}
              className="cursor-pointer gap-2 rounded-lg"
            >
              <Sun className="size-4 text-muted-foreground" />
              <span className="flex-1">Claro</span>
              {theme === "light" && <Check className="size-4 text-primary" />}
            </DropdownMenuItem>

            <DropdownMenuItem
              onClick={() => setTheme("dark")}
              className="cursor-pointer gap-2 rounded-lg"
            >
              <Moon className="size-4 text-muted-foreground" />
              <span className="flex-1">Oscuro</span>
              {theme === "dark" && <Check className="size-4 text-primary" />}
            </DropdownMenuItem>

            <DropdownMenuItem
              onClick={() => setTheme("system")}
              className="cursor-pointer gap-2 rounded-lg"
            >
              <Monitor className="size-4 text-muted-foreground" />
              <span className="flex-1">Sistema</span>
              {theme === "system" && <Check className="size-4 text-primary" />}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
