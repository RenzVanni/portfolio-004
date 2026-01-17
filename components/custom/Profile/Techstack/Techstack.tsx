import { Badge } from "@/components/ui/badge";
import { constantsTechStack } from "@/constants/ConstantsTechStack";
import { Cpu } from "lucide-react";
import React from "react";

const Techstack = () => {
  return (
    <div>
      <div className="flex items-center gap-3 mb-3">
        <Cpu size={16} />
        <p className="text-md text-muted-foreground font-semibold">TechStack</p>
      </div>
      <div className="flex w-full flex-wrap gap-2">
        {constantsTechStack.map((item) => (
          <item.icon key={item.id} size={30} />
        ))}
      </div>
    </div>
  );
};

export default Techstack;
