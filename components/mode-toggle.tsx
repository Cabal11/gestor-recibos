"use client";

import { useTheme } from "next-themes";
import { Moon, Sun, Monitor, Check } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function ModeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          aria-label="Cambiar apariencia"
          className="size-9 rounded-xl border-sidebar-border bg-sidebar hover:bg-sidebar-accent"
        >
          <Sun className="size-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />

          <Moon className="absolute size-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        </Button>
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
  );
}
