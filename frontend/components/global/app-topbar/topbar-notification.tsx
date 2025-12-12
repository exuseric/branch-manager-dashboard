import { Bell } from "lucide-react";

export default function TopbarNotification() {
  return (
    <div className="notification-component relative isolate">
      <Bell size={24} className="text-neutral-500" />
      <div className="size-4 bg-red-500 rounded-full absolute left-2 top-0 transform -translate-y-1/2 text-white grid place-items-center">
        <span className="text-[0.7em] h-fit leading-none">2</span>
      </div>
    </div>
  );
}
