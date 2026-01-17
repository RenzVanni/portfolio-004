import AboutMe from "@/components/custom/Profile/About/AboutMe";
import Experience from "@/components/custom/Profile/Experience/Experience";
import CustomAvatar from "@/components/custom/Profile/components/CustomAvatar";
import Profile from "@/components/custom/Profile/Profile";
import Techstack from "@/components/custom/Profile/Techstack/Techstack";
import Education from "@/components/custom/Profile/Education/Education";
import { SidebarTrigger } from "@/components/ui/sidebar";
import Image from "next/image";
import Projects from "@/components/custom/Projects/Projects";
import Capstone from "@/components/custom/Profile/Capstone/Capstone";

export default function Home() {
  return (
    <div className="w-full h-full overflow-hidden p-3 flex flex-col lg:flex-row">
      <div className="flex-1 lg:overflow-y-scroll pr-4">
        <Profile />
        <br />
        <hr />
        <br />
        <Techstack />
        <br />
        <hr />
        <br />
        <AboutMe />
        <br />
        <hr />
        <br />
        <Experience />
        <br />
        <hr />
        <br />
        <Education />
        <div className="lg:hidden">
          <br />
          <hr />
          <br />
        </div>
      </div>
      <div className="flex-1 lg:overflow-y-scroll">
        <Capstone />
      </div>
    </div>
  );
}
