import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FileUser } from "lucide-react";
import React from "react";
import Pdf from "./components/Pdf";

const Resume = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">
          <FileUser />
        </Button>
      </DialogTrigger>
      <DialogContent className="">
        <DialogHeader>
          <DialogTitle>Resume</DialogTitle>
        </DialogHeader>
        <div className="w-auto">
          <Pdf />
        </div>
        <DialogFooter>
          <Button variant="outline" className="w-full">
            <a href="/RenzVanni_Bato_CV.pdf" download target="_blank">
              Download
            </a>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default Resume;
