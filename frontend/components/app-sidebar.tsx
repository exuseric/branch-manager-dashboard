import * as React from "react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import Link from "next/link";
import { Badge } from "./ui/badge";
import { Activity } from "react";
import Image from "next/image";

const data = {
  user: {
    id: "M001",
    name: "John Doe",
    email: "john.doe@example.com",
    avatar: "/avatar.png",
    assignedLeadsCount: 200,
    leadsAssignedByMeCount: 20,
  },
  nav: [
    {
      title: "Dashboard",
      url: "#",
    },
    {
      title: "Assigned Leads",
      url: "#",
      hasBadge: true,
      identifier: "assigned-leads-count",
    },
    {
      title: "Leads Assigned By Me",
      url: "#",
      hasBadge: true,
      identifier: "leads-assigned-count",
    },
    {
      title: "Upload Leads",
      url: "#",
    },
    {
      title: "Leads Follow up",
      url: "#",
    },
    {
      title: "Add Leads",
      url: "#",
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
      <SidebarHeader className="bg-primary px-0 h-nav-height text-white">
        <div className="flex flex-row items-center justify-center gap-x-2 w-full">
          <Image src="/logo.png" alt="Avatar" width={135} height={49} />
        </div>
      </SidebarHeader>
      <SidebarContent className="bg-white px-0">
        <SidebarGroup className="mt-4 px-1">
          <SidebarGroupContent>
            <SidebarMenu className="gap-y-4">
              {data.nav.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url} className="py-3 px-2 h-10">
                      {item.title}
                      <Activity mode={item.hasBadge ? "visible" : "hidden"}>
                        {item.identifier === "assigned-leads-count" && (
                          <Badge variant="green">{data.user.assignedLeadsCount}</Badge>
                        )}
                        {item.identifier === "leads-assigned-count" && (
                          <Badge variant="blue">{data.user.leadsAssignedByMeCount}</Badge>
                        )}
                      </Activity>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
