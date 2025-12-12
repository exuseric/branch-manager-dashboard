import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";
import ProfileAvatar from "./profile-avatar";

export default function TopbarUserProfile() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative pl-0 rounded-l-full">
          <ProfileAvatar />
          John Doe
          <span className="icon">
            <ChevronDown size={18} />
          </span>
        </Button>
      </DropdownMenuTrigger>
    </DropdownMenu>
  );
}
