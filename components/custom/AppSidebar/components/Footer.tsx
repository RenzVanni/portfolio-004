import { DropdownMenu } from "@/components/ui/dropdown-menu";
import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import React from "react";
import { ModeToggle } from "../../ModeToggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const Footer = () => {
  return (
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupContent className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="object-cover">
              <AvatarImage
                src="/photo/grad-pic-1.jpeg"
                className="object-cover object-top"
              />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <p className="text-sm font-semibold">Renz</p>
          </div>
          <ModeToggle />
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  );
};

export default Footer;
