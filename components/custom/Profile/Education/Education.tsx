import { BookMarked } from "lucide-react";
import React from "react";
import { Card, CardDescription, CardHeader, CardTitle } from "../../../ui/card";

const Education = () => {
  return (
    <div>
      <div className="flex items-center gap-3 mb-3">
        <BookMarked size={16} />
        <p className="text-md text-muted-foreground font-semibold">Education</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>STI College Dasmarinas</CardTitle>
          <CardDescription>
            <p>Bachelor of Science in Information Technology</p>
            <p>2020 - 2024</p>
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
};

export default Education;
