import { Logo2 } from "@/assets/logo";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import React from "react";

const Header = () => {
  return (
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupContent className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* <Avatar>
              <AvatarImage src="/avatar.jpeg" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar> */}
            <Logo2 />
            <p className="text-base font-semibold">My Portfolio</p>
          </div>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  );
};

export default Header;
