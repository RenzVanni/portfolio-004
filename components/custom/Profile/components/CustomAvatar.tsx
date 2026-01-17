import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import React from "react";

const CustomAvatar = () => {
  return (
    <Avatar className=" w-18 h-18 md:w-30 md:h-30">
      <AvatarImage
        src="/photo/grad-pic-1.jpeg"
        className="object-cover object-top"
      />
      <AvatarFallback>Avatar</AvatarFallback>
    </Avatar>
  );
};

export default CustomAvatar;
