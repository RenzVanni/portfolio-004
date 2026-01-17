import { UserPen } from "lucide-react";
import React from "react";

const AboutMe = () => {
  return (
    <div>
      <div className="flex items-center gap-3 mb-3">
        <UserPen size={16} />
        <p className="text-md text-muted-foreground font-semibold">About Me</p>
      </div>
      <blockquote className="mt-6 border-l-2 pl-6 italic">
        Entry-level Full Stack Developer with a Bachelor’s degree in Information
        Technology. Experienced in building responsive web applications using
        React for the frontend, Spring Boot for the backend, and PostgreSQL for
        database management. Skilled in developing and consuming RESTful APIs,
        implementing clean UI/UX, and writing maintainable, scalable code.
        Highly motivated, adaptable, and committed to continuous learning to
        grow as a developer and contribute effectively to team projects.
      </blockquote>
    </div>
  );
};

export default AboutMe;
