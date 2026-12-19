"use client";

import * as React from "react";

import { NavMain } from "@/components/nav-main";
import { NavUser } from "@/components/nav-user";
import { WorkspaceBrand } from "@/components/workspace-brand";
import { ModeToggle } from "./mode-toggle";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

import { House, Wallet, FileText } from "lucide-react";

import { authClient } from "@/lib/auth/auth_client";
import { ServerStatusIndicator } from "./server-status-indicator";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;

  const data = {
    user: {
      name: user?.name ?? "Usuario",
      email: user?.email ?? "",
      avatar: "/avatars/shadcn.jpg",
    },

    navMain: [
      {
        title: "Inicio",
        url: "/dashboard",
        icon: <House />,
      },
      {
        title: "Pagos",
        url: "#",
        icon: <Wallet />,
        items: [
          {
            title: "Registrar pagos",
            url: "/dashboard/registrar",
          },
          {
            title: "Historial de pagos",
            url: "/dashboard/historial",
          },
        ],
      },
      {
        title: "Contratos",
        url: "/dashboard/contratos",
        icon: <FileText />,
      },
    ],
  };

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader className="gap-3 p-3">
        <WorkspaceBrand />

        <div className="flex items-center justify-start">
          <ModeToggle />
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2">
        <NavMain items={data.navMain} />
      </SidebarContent>

      <SidebarFooter className="p-3">
        <ServerStatusIndicator />
        {!isPending && user && <NavUser user={data.user} />}
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
