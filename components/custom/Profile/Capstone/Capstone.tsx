import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { constantsCapstone } from "@/constants/ConstantsCapstone";
import { Cpu, FolderGit2, UsersRound } from "lucide-react";
import React from "react";

const Capstone = () => {
  const { title, context, hero, techs, devs } = constantsCapstone;
  return (
    <div>
      <div className="flex items-center gap-3 mb-3">
        <UsersRound size={16} />
        <p className="text-md text-muted-foreground font-semibold">Capstone</p>
      </div>
      <div className="flex items-center justify-center">
        <div className="max-w-xl flex-1">
          <div
            className="h-60 rounded-t-xl bg-cover overflow-hidden"
            style={{ backgroundImage: `url(${hero})` }}
          ></div>
          <Card className="overflow-hidden rounded-t-none">
            <CardHeader className="z-10">
              <CardTitle>{title}</CardTitle>
              <CardDescription>{context}</CardDescription>
            </CardHeader>
            <CardContent className=" z-10">
              <div className="flex items-center gap-3 mb-3">
                <Cpu size={15} />
                <p className="text-sm text-muted-foreground font-semibold">
                  TechStack
                </p>
              </div>
              <div className="flex w-full flex-wrap gap-2">
                {techs.map((_, count) => (
                  <_ key={count} size={20} />
                ))}
              </div>
              <br />
              <hr />
              <br />
              <div className="flex items-center gap-3">
                <Cpu size={15} />
                <p className="text-sm text-muted-foreground font-semibold">
                  Members
                </p>
              </div>
              <div className="flex w-full flex-wrap gap-2">
                {devs.map((dev, index) => (
                  <div className="" key={index}>
                    <blockquote className="mt-3 border-l-2 pl-6 italic leading-0">
                      <p className="text-sm">{dev.name}</p>
                      <span className="text-xs">{dev.role}</span>
                    </blockquote>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Capstone;
