import { getCurrentAgentAction } from "@/app/(pages)/(homepage)/actions/actions";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";
import ProfileAvatar from "./profile-avatar";

export default async function TopbarUserProfile() {
  const {agent} = await getCurrentAgentAction()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative pl-0 rounded-l-full">
          <ProfileAvatar />
          {agent.name}
          <span className="icon">
            <ChevronDown size={18} />
          </span>
        </Button>
      </DropdownMenuTrigger>
    </DropdownMenu>
  );
}
