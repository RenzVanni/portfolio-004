import React from "react";
import CustomAvatar from "./components/CustomAvatar";
import { PhoneCall } from "lucide-react";
import { constantsProfile } from "@/constants/ConstantsProfile";

const Profile = () => {
  return (
    <div className="flex items-center gap-3">
      <CustomAvatar />
      <div>
        <h1 className="text-lg leading-4 font-bold">Renz Vanni M. Bato</h1>

        <p className="text-md text-muted-foreground mb-2 font-semibold">
          Fullstack Developer
        </p>
        {constantsProfile.map((item) => (
          <div className="flex items-center gap-2" key={item.id}>
            <item.icon size={12} />
            <span className="text-xs text-muted-foreground font-semibold">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Profile;
