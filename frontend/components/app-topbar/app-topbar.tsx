import TopbarNav from "@/components/app-topbar/topbar-nav";
import TopbarSearch from "./topbar-search";
import TopbarNotification from "./topbar-notification";

export default function AppTopbar() {
  return (
    <header className="bg-white w-full h-nav-height shadow-md sticky top-0 inset-x-0 z-50">
      <div className="container h-full grid grid-cols-[auto_1fr] gap-x-2">
        <TopbarNav />
        <div className="w-full h-full flex items-center justify-between">
          <TopbarSearch />
          <TopbarNotification />
        </div>
      </div>
    </header>
  );
}
