import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { constantsProjects } from "@/constants/ConstantsProjects";
import { Briefcase, Cpu, FolderGit2 } from "lucide-react";
import Image from "next/image";
import React from "react";

const Projects = () => {
  return (
    <div>
      <div className="flex items-center gap-3 mb-3">
        <FolderGit2 size={18} />
        <p className="text-lg text-muted-foreground font-semibold">Projects</p>
      </div>
      <div className="flex items-center justify-center">
        <Carousel
          opts={{ align: "start", loop: true }}
          className="w-full max-w-6xl"
        >
          <CarouselContent>
            {constantsProjects.map((item, index) => (
              <CarouselItem key={index} className="sm:basis-1/2 md:basis-1/3">
                <div className="p-1 h-full flex flex-col">
                  <div
                    className="h-50 rounded-t-xl bg-cover overflow-hidden"
                    style={{ backgroundImage: `url(${item.hero})` }}
                  ></div>
                  <Card className="overflow-hidden flex-1 rounded-t-none border-t-0">
                    <CardHeader className="z-10">
                      <CardTitle>{item.title}</CardTitle>
                      <CardDescription>
                        <p>{item.context}</p>
                        <br />
                        <p className="text-xs text-muted-foreground font-semibold">
                          {item.disclaimer}
                        </p>
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="z-10 flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <Cpu size={15} />
                        <p className="text-sm text-muted-foreground font-semibold">
                          TechStack
                        </p>
                      </div>
                      <div className="flex w-full flex-wrap gap-2">
                        {item.techs.map((_, count) => (
                          <_ key={count} size={20} />
                        ))}
                      </div>
                    </CardContent>
                    <CardFooter className="gap-3">
                      {item.linksIcon.map((_, index) => (
                        <Button
                          variant="outline"
                          key={index}
                          className="flex-1"
                        >
                          <a href={item.link[index]} target="_blank">
                            {<_ size={20} />}
                          </a>
                        </Button>
                      ))}
                    </CardFooter>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </div>
  );
};

export default Projects;
