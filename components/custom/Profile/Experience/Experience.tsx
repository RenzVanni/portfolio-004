import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { constantsExperience } from "@/constants/ConstantsExperience";
import { Briefcase } from "lucide-react";
import Image from "next/image";
import React from "react";

const Experience = () => {
  return (
    <div>
      <div className="flex items-center gap-3 mb-3">
        <Briefcase size={16} />
        <p className="text-md text-muted-foreground font-semibold">
          Work Experience
        </p>
      </div>
      {constantsExperience.map((item) => (
        <Card key={item.id}>
          <CardHeader>
            <CardTitle>{item.role}</CardTitle>
            <CardDescription>
              <p>{item.company}</p>
              <p>{item.date}</p>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="ml-6 list-disc [&>li]:mt-2">
              {item.description.map((value) => (
                <li key={value.id}>{value.value}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default Experience;
