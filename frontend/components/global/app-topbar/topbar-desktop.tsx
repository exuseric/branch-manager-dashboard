import TopbarNav from "./topbar-nav";
import TopbarNotification from "./topbar-notification";
import TopbarSearch from "./topbar-search";
import TopbarUserProfile from "./topbar-user-profile/topbar-user-profile";

export default function TopbarDesktop() {
  return (
    <header className="bg-white w-full h-nav-height shadow-md sticky top-0 inset-x-0 z-50 hidden md:block">
      {/*Desktop*/}
      <div className="container h-full md:grid grid-cols-[auto_1fr_auto] gap-x-3 items-center">
        <TopbarNav />
        <TopbarSearch />
        <div className="w-full h-full flex items-center justify-end gap-3">
          <TopbarNotification />
          <TopbarUserProfile />
        </div>
      </div>
    </header>
  );
}
