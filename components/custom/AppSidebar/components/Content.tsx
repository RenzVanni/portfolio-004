"use client";
import {
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { constantsRoutes } from "@/constants/ConstantsRoutes";
import { SquareUserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";

const Content = () => {
  const router = useRouter();
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Content</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          <SidebarMenuItem>
            {constantsRoutes.map((item, index) => (
              <SidebarMenuButton
                key={index}
                onClick={() => router.push(item.route)}
              >
                <item.icon />
                {item.name}
              </SidebarMenuButton>
            ))}
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
};

export default Content;
